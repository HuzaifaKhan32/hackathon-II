import { fetchAPI } from "@/lib/api";

describe("fetchAPI", () => {
  const mockApiUrl = "http://localhost:8000";
  const originalFetch = global.fetch; // Store original fetch

  beforeEach(() => {
    global.fetch = jest.fn(); // Mock global fetch
    // Mock localStorage
    Object.defineProperty(window, "localStorage", {
      value: {
        getItem: jest.fn(() => "mock-token"),
      },
      writable: true,
    });
  });

  afterEach(() => {
    global.fetch = originalFetch; // Restore original fetch
    jest.restoreAllMocks();
  });

  it("sends requests with Authorization header if token exists", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ message: "Success" }),
    });

    await fetchAPI("/test-endpoint");

    expect(global.fetch).toHaveBeenCalledWith(
      `${mockApiUrl}/test-endpoint`,
      expect.objectContaining({
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer mock-token",
        },
      }),
    );
  });

  it("sends requests without Authorization header if no token", async () => {
    (window.localStorage.getItem as jest.Mock).mockReturnValueOnce(null); // No token
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ message: "Success" }),
    });

    await fetchAPI("/test-endpoint");

    expect(global.fetch).toHaveBeenCalledWith(
      `${mockApiUrl}/test-endpoint`,
      expect.objectContaining({
        headers: {
          "Content-Type": "application/json",
        },
      }),
    );
  });

  it("throws an error for non-OK responses with detail message", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: () => Promise.resolve({ detail: "Bad Request" }),
    });

    await expect(fetchAPI("/error-endpoint")).rejects.toThrow("Bad Request");
  });

  it("throws a generic error for non-OK responses without detail message", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: () => Promise.resolve({}), // No detail in JSON
    });

    await expect(fetchAPI("/generic-error-endpoint")).rejects.toThrow(
      "Something went wrong",
    );
  });

  it("throws a generic error if json parsing fails on non-OK response", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: () => Promise.reject(new Error("Failed to parse JSON")), // JSON parsing fails
    });

    await expect(fetchAPI("/json-parse-error-endpoint")).rejects.toThrow(
      "Network error",
    );
  });
});
