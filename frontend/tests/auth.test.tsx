import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useRouter } from "next/navigation";
import LoginPage from "@/app/login/page";
import SignupPage from "@/app/signup/page";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { fetchAPI } from "@/lib/api";

// Mock useRouter
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

// Mock fetchAPI
jest.mock("@/lib/api", () => ({
  fetchAPI: jest.fn(),
}));

// Mock useAuth to provide login/logout functionality for tests
jest.mock("@/context/AuthContext", () => ({
  ...jest.requireActual("@/context/AuthContext"), // Import and retain default behavior
  useAuth: jest.fn(() => ({
    user: null, // Default to unauthenticated
    loading: false,
    login: jest.fn(),
    logout: jest.fn(),
  })),
}));

describe("Authentication Pages", () => {
  const mockPush = jest.fn();
  const mockLogin = jest.fn();

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });
    (useAuth as jest.Mock).mockReturnValue({
      user: null,
      loading: false,
      login: mockLogin,
      logout: jest.fn(),
    });
    (fetchAPI as jest.Mock).mockClear();
    mockPush.mockClear();
    mockLogin.mockClear();
  });

  describe("LoginPage", () => {
    it("renders login form", () => {
      render(<LoginPage />);
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /sign in/i }),
      ).toBeInTheDocument();
    });

    it("handles successful login", async () => {
      (fetchAPI as jest.Mock).mockResolvedValueOnce({
        access_token: "test_token",
      });

      render(<LoginPage />);

      fireEvent.change(screen.getByLabelText(/email address/i), {
        target: { value: "test@example.com" },
      });
      fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: "password123" },
      });
      fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

      await waitFor(() => {
        expect(fetchAPI).toHaveBeenCalledWith(
          "/api/auth/login",
          expect.any(Object),
        );
        expect(mockLogin).toHaveBeenCalledWith("test_token");
        // expect(mockPush).toHaveBeenCalledWith('/dashboard'); // login fn handles push
      });
    });

    it("displays error message on failed login", async () => {
      (fetchAPI as jest.Mock).mockRejectedValueOnce(
        new Error("Invalid credentials"),
      );

      render(<LoginPage />);

      fireEvent.change(screen.getByLabelText(/email address/i), {
        target: { value: "test@example.com" },
      });
      fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: "wrongpass" },
      });
      fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

      await waitFor(() => {
        expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
      });
    });
  });

  describe("SignupPage", () => {
    it("renders signup form", () => {
      render(<SignupPage />);
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /sign up/i }),
      ).toBeInTheDocument();
    });

    it("handles successful signup and auto-login", async () => {
      (fetchAPI as jest.Mock)
        .mockResolvedValueOnce({ id: "some-uuid", email: "new@example.com" }) // Register success
        .mockResolvedValueOnce({ access_token: "new_user_token" }); // Auto-login success

      render(<SignupPage />);

      fireEvent.change(screen.getByLabelText(/email address/i), {
        target: { value: "new@example.com" },
      });
      fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: "newpassword" },
      });
      fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

      await waitFor(() => {
        expect(fetchAPI).toHaveBeenCalledTimes(2); // Register + Login
        expect(fetchAPI).toHaveBeenCalledWith(
          "/api/auth/register",
          expect.any(Object),
        );
        expect(fetchAPI).toHaveBeenCalledWith(
          "/api/auth/login",
          expect.any(Object),
        );
        expect(mockLogin).toHaveBeenCalledWith("new_user_token");
      });
    });

    it("displays error message on failed signup", async () => {
      (fetchAPI as jest.Mock).mockRejectedValueOnce(
        new Error("Email already taken"),
      );

      render(<SignupPage />);

      fireEvent.change(screen.getByLabelText(/email address/i), {
        target: { value: "existing@example.com" },
      });
      fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: "password" },
      });
      fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

      await waitFor(() => {
        expect(screen.getByText(/email already taken/i)).toBeInTheDocument();
      });
    });
  });
});
