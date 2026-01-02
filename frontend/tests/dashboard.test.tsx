import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import DashboardPage from "@/app/dashboard/page";
import CreateTaskModal from "@/components/CreateTaskModal";
import { useAuth } from "@/context/AuthContext";
import { fetchAPI } from "@/lib/api";

// Mock useAuth for authenticated state
jest.mock("@/context/AuthContext", () => ({
  useAuth: jest.fn(() => ({
    user: { id: "test-user-id" }, // Mock authenticated user
    loading: false,
    login: jest.fn(),
    logout: jest.fn(),
  })),
}));

// Mock fetchAPI for API calls
jest.mock("@/lib/api", () => ({
  fetchAPI: jest.fn(),
}));

describe("DashboardPage", () => {
  beforeEach(() => {
    (fetchAPI as jest.Mock).mockClear();
    (fetchAPI as jest.Mock).mockResolvedValue([]); // Default: no tasks
  });

  it("renders dashboard elements", async () => {
    render(<DashboardPage />);
    expect(screen.getByText("All Tasks")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Ask AI to create a task..."),
    ).toBeInTheDocument();
    expect(screen.getByText("Today's Priority")).toBeInTheDocument();
  });

  it("fetches and displays tasks on load", async () => {
    const mockTasks = [
      { id: 1, title: "Test Task 1", description: "Desc 1", completed: false },
      { id: 2, title: "Test Task 2", description: "Desc 2", completed: true },
    ];
    (fetchAPI as jest.Mock).mockResolvedValue(mockTasks);

    render(<DashboardPage />);

    await waitFor(() => {
      expect(fetchAPI).toHaveBeenCalledWith("/api/tasks/");
      expect(screen.getByText("Test Task 1")).toBeInTheDocument();
      expect(screen.getByText("Test Task 2")).toBeInTheDocument();
    });
  });

  it("opens and closes CreateTaskModal", async () => {
    render(<DashboardPage />);

    fireEvent.click(screen.getByRole("button", { name: /add/i })); // FAB
    expect(screen.getByText("Create New Task")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /cancel/i })); // Cancel button in modal
    await waitFor(() => {
      expect(screen.queryByText("Create New Task")).not.toBeInTheDocument();
    });
  });

  it("creates a new task via modal", async () => {
    (fetchAPI as jest.Mock).mockResolvedValueOnce([]); // initial fetch
    (fetchAPI as jest.Mock).mockResolvedValueOnce({
      id: 3,
      title: "New Task",
      description: "Modal Task",
      completed: false,
    }); // create task
    (fetchAPI as jest.Mock).mockResolvedValueOnce([
      { id: 3, title: "New Task", description: "Modal Task", completed: false },
    ]); // refetch

    render(<DashboardPage />);

    fireEvent.click(screen.getByRole("button", { name: /add/i }));
    fireEvent.change(screen.getByLabelText(/task title/i), {
      target: { value: "New Task" },
    });
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: "Modal Task" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create task/i }));

    await waitFor(() => {
      expect(fetchAPI).toHaveBeenCalledWith(
        "/api/tasks/",
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify({
            title: "New Task",
            description: "Modal Task",
          }),
        }),
      );
      expect(screen.getByText("New Task")).toBeInTheDocument();
    });
  });

  it("toggles task completion", async () => {
    const mockTasks = [
      { id: 1, title: "Toggle Task", description: "Desc", completed: false },
    ];
    (fetchAPI as jest.Mock)
      .mockResolvedValueOnce(mockTasks) // initial fetch
      .mockResolvedValueOnce({ ...mockTasks[0], completed: true }) // patch call
      .mockResolvedValueOnce([{ ...mockTasks[0], completed: true }]); // refetch

    render(<DashboardPage />);

    await waitFor(() =>
      expect(screen.getByText("Toggle Task")).toBeInTheDocument(),
    );

    fireEvent.click(screen.getByRole("button", { name: /check/i })); // click checkbox

    await waitFor(() => {
      expect(fetchAPI).toHaveBeenCalledWith(
        "/api/tasks/1",
        expect.objectContaining({
          method: "PATCH",
          body: JSON.stringify({ completed: true }),
        }),
      );
      expect(screen.getByText("Toggle Task")).toHaveClass("line-through");
    });
  });

  it("deletes a task", async () => {
    const mockTasks = [
      { id: 1, title: "Delete Me", description: "Desc", completed: false },
    ];
    (fetchAPI as jest.Mock)
      .mockResolvedValueOnce(mockTasks) // initial fetch
      .mockResolvedValueOnce({}) // delete call (204 No Content)
      .mockResolvedValueOnce([]); // refetch, now empty

    render(<DashboardPage />);

    await waitFor(() =>
      expect(screen.getByText("Delete Me")).toBeInTheDocument(),
    );

    fireEvent.click(screen.getByRole("button", { name: /delete/i }));

    await waitFor(() => {
      expect(fetchAPI).toHaveBeenCalledWith(
        "/api/tasks/1",
        expect.objectContaining({
          method: "DELETE",
        }),
      );
      expect(screen.queryByText("Delete Me")).not.toBeInTheDocument();
    });
  });
});
