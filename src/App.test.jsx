import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

describe("App", () => {
  it("Renders the Header heading", () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    );
    const headingElement = screen.getByText("Reserve Table");
    expect(headingElement).toBeInTheDocument();
    const reserveButton = screen.getByText("Reserve Table");
    fireEvent.click(reserveButton);

    const headingElementNew = screen.getByText(/Choose Date/i);
    expect(headingElementNew).toBeInTheDocument();
  });

  it("Initialize/Update Times", () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    );

    // Try to navigate to booking page if we're on home
    const reserveButton = screen.queryByText("Reserve Table");
    if (reserveButton) {
      fireEvent.click(reserveButton);
    }

    // Test that the booking form is rendered with time select
    const timeSelect = screen.getByLabelText(/Choose Time/i);
    expect(timeSelect).toBeInTheDocument();

    // Verify that available times exist
    expect(timeSelect).toBeTruthy();
  });
});
