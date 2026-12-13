
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

describe("Personal Project Showcase App", () => {
  test("displays the application heading", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: /personal project showcase app/i,
      })
    ).toBeInTheDocument();
  });

  test("displays the initial projects", () => {
    render(<App />);

    expect(
      screen.getByText("Personal Portfolio Website")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Weather Application")
    ).toBeInTheDocument();
  });

  test("allows a user to add a new project", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByLabelText(/project title/i),
      "Student Management System"
    );

    await user.type(
      screen.getByLabelText(/project description/i),
      "An application for managing student records."
    );

    await user.click(
      screen.getByRole("button", { name: /add project/i })
    );

    expect(
      screen.getByText("Student Management System")
    ).toBeInTheDocument();

    expect(
      screen.getByText("An application for managing student records.")
    ).toBeInTheDocument();
  });
});



test("filters projects when a user searches", async () => {
  const user = userEvent.setup();

  render(<App />);

  const searchInput = screen.getByRole("textbox", {
    name: /search projects/i,
  });

  await user.type(searchInput, "Weather");

  expect(
    screen.getByText("Weather Application")
  ).toBeInTheDocument();

  expect(
    screen.queryByText("Personal Portfolio Website")
  ).not.toBeInTheDocument();
});
