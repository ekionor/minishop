import { screen } from "@testing-library/dom";
import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import NotFoundPage from "./NotFoundPage.jsx";

describe("Not found page", () => {
  it("displays Not Found Page", () => {
    render(<NotFoundPage />);

    const header = screen.getByRole("heading", {
      level: 1,
      name: /404 - page not found/i,
    });

    expect(header).toBeInTheDocument();
  });
});
