import { render, screen } from "@testing-library/react";
import { HangManWord } from "./HangManWord";

describe("HangManWord", () => {
  test("no letters are visible when none guessed", () => {
    render(<HangManWord guessedLetters={[]} wordToGuess="Hayder" />);

    expect(screen.queryByText("H")).not.toBeVisible();
    expect(screen.queryByText("a")).not.toBeVisible();
    expect(screen.queryByText("y")).not.toBeVisible();
    expect(screen.queryByText("d")).not.toBeVisible();
    expect(screen.queryByText("e")).not.toBeVisible();
    expect(screen.queryByText("r")).not.toBeVisible();
  });

  test("only guessed letters are visible", () => {
    render(<HangManWord guessedLetters={["H", "r"]} wordToGuess="Hayder" />);

    expect(screen.getByText("H")).toBeVisible();
    expect(screen.getByText("r")).toBeVisible();

    expect(screen.getByText("a")).not.toBeVisible();
    expect(screen.getByText("e")).not.toBeVisible();
    expect(screen.getByText("y")).not.toBeVisible();
    expect(screen.getByText("d")).not.toBeVisible();
  });

  test("All guessed letters are visible", () => {
    render(
      <HangManWord
        guessedLetters={["H", "a", "y", "d", "e", "r"]}
        wordToGuess="Hayder"
      />
    );

    expect(screen.getByText("H")).toBeVisible();
    expect(screen.getByText("a")).toBeVisible();
    expect(screen.getByText("y")).toBeVisible();
    expect(screen.getByText("d")).toBeVisible();
    expect(screen.getByText("e")).toBeVisible();
    expect(screen.getByText("r")).toBeVisible();
  });
});
