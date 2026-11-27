import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";

import App from "./App.jsx";

function renderWithRouter(route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}
describe("App", () => {
  it("renders the application heading", () => {
    renderWithRouter();

    expect(
      screen.getByRole("heading", {
        name: /minishop/i,
      }),
    ).toBeInTheDocument();
  });

  it("renders the basic application layout", () => {
    renderWithRouter();

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("renders the HomePage at the root route", () => {
    renderWithRouter();

    expect(screen.getByRole("heading", { name: /home/i, level: 2 }));
  });

  it("renders the NotFoundPage at an unknown route", () => {
    renderWithRouter("/unknown-route");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /404 - page not found/i,
      }),
    );
  });
});
