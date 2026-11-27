import { screen } from "@testing-library/dom";
import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import HomePage from "./HomePage.jsx";

describe("Homepage", () => {
  it("displays HomePage", () => {
    render(<HomePage />);

    const text = screen.getByRole("heading", { name: /home/i, level: 2 });

    expect(text).toBeInTheDocument();
  });
});
