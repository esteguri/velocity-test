import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import Home from "@/app/page";
import { ThemeProvider } from "@/components/theme-provider";

const renderPage = () =>
  render(
    <ThemeProvider>
      <Home />
    </ThemeProvider>
  );

describe("Velocity Test UI", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders the hero content", () => {
    renderPage();

    expect(
      screen.getByRole("heading", {
        name: /revisa la velocidad real de tu red/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /iniciar prueba/i })
    ).toBeInTheDocument();
  });

  it("simulates a test run", async () => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0.5);

    renderPage();

    fireEvent.click(screen.getByRole("button", { name: /iniciar prueba/i }));
    expect(screen.getByText(/midiendo en tiempo real/i)).toBeInTheDocument();

    await act(async () => {
      vi.advanceTimersByTime(8000);
      vi.runOnlyPendingTimers();
    });

    expect(screen.getByText(/prueba completada/i)).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("toggles the theme", async () => {
    const user = userEvent.setup();
    renderPage();

    const toggle = await screen.findByRole("switch", {
      name: /cambiar tema/i,
    });

    await waitFor(() => expect(toggle).toBeEnabled());
    await user.click(toggle);

    expect(document.documentElement).toHaveClass("dark");
  });

  it("ensures progress percentage is always an integer", async () => {
    vi.useFakeTimers();
    renderPage();

    fireEvent.click(screen.getByRole("button", { name: /iniciar prueba/i }));

    // Check multiple steps of the progress
    for (let i = 0; i < 10; i++) {
      await act(async () => {
        vi.advanceTimersByTime(240);
      });

      const progressLabel = screen.getByText(/Progreso/i);
      const progressValue = progressLabel.nextElementSibling;
      const text = progressValue?.textContent || "";
      
      // Should catch things like "12.34%" but not "12%"
      expect(text).not.toMatch(/\d+\.\d+%/);
      expect(text).toMatch(/^\d+%/);
    }

    // Finish the test
    await act(async () => {
      vi.advanceTimersByTime(10000);
    });

    expect(screen.getByText("100%")).toBeInTheDocument();
  });
});
