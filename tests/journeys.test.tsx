import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { QuickReturn } from "../components/QuickReturn";
import { Hero } from "../components/Hero";
afterEach(cleanup);

test("one-click return keeps chat open and can be replayed", () => {
  render(<QuickReturn />);
  const click = (name: string | RegExp) =>
    fireEvent.click(screen.getByRole("button", { name }));
  click("Pause 2 & return");
  assert.match(
    screen.getByRole("status").textContent || "",
    /Chat stayed open/,
  );
  click("Replay switch");
  click(/Client portal/);
  click(/Invoice.pdf/);
  click("Resume only");
  assert.match(
    screen.getByRole("status").textContent || "",
    /All current windows stayed open/,
  );
});
test("design example follows the proof through a partial switch", () => {
  render(<Hero />);
  fireEvent.click(screen.getByRole("button", { name: "Design" }));
  const scene = within(
    screen.getByRole("region", { name: "Interactive browser demo" }),
  );
  const click = (name: string) =>
    fireEvent.click(scene.getByRole("button", { name }));
  scene.getByDisplayValue("Try the narrower wordmark");
  click("Pause 3 windows");
  click("Review my return");
  click("Proof.pdf");
  click("Pause 1 window & switch");
  assert.match(scene.getByRole("status").textContent || "", /1 window parked/);
  scene.getByText("Try the narrower wordmark");
});
test("research keeps meeting notes open and clears the selection on a change of story", () => {
  render(<Hero />);
  fireEvent.click(screen.getByRole("button", { name: "Research" }));
  const scene = within(
    screen.getByRole("region", { name: "Interactive browser demo" }),
  );
  const click = (name: string | RegExp) =>
    fireEvent.click(scene.getByRole("button", { name }));
  click("Pause 3 windows");
  click("Review my return");
  click(/Resume only/);
  scene.getByText("Check the sample size in table 3");
  assert.match(
    scene.getByRole("status").textContent || "",
    /All current windows/,
  );
  fireEvent.click(screen.getByRole("button", { name: "Coding" }));
  screen.getByDisplayValue("Finish the checkout animation");
});
