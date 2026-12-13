import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  act,
  render,
  screen,
  fireEvent,
  cleanup,
} from "@testing-library/react";
import Demo from "../components/Demo";
import { Appearance } from "../components/Appearance";
import { Studio } from "../components/Studio";
import { Shortcuts } from "../components/Shortcuts";
afterEach(cleanup);
const btn = (name: string | RegExp) => screen.getByRole("button", { name });
const click = (name: string | RegExp) => fireEvent.click(btn(name));
const status = () => screen.getByRole("status").textContent || "";
function review() {
  click("Pause 3 windows");
  click("Review my return");
}
test("switch suggests only new windows", () => {
  render(<Demo />);
  review();
  assert.equal(btn("Chat").getAttribute("aria-pressed"), "false");
  click("Pause 2 windows & switch");
  assert.match(status(), /2 windows parked. Chat stayed open/);
  screen.getByText("Finish the checkout animation");
});
test("going back clears invisible selections", () => {
  render(<Demo />);
  review();
  click("Chat");
  btn("Pause 3 windows & switch");
  click("Previous step");
  click("Previous step");
  click("Chat");
  click("Pause 4 windows");
  click("Review my return");
  assert.equal(screen.queryByText("Chat"), null);
  btn("Pause 2 windows & switch");
});
test("edge preview restores the note and goes back to the interruption", () => {
  render(<Demo />);
  const input = screen.getByRole("textbox");
  fireEvent.change(input, { target: { value: "Check total" } });
  fireEvent.keyDown(input, { key: "Enter" });
  click("Preview parked project");
  click("Resume");
  screen.getByText("Check total");
  assert.match(status(), /All current windows/);
  click("Previous step");
  btn("Review my return");
});
test("review keeps current windows and returns to review", () => {
  render(<Demo />);
  review();
  click(/Resume only/);
  assert.match(status(), /All current windows/);
  click("Previous step");
  click("Invoice.pdf");
  click("Client portal");
  click("Resume only");
  assert.match(status(), /All current windows/);
});
test("empty selection blocks Enter", () => {
  render(<Demo />);
  click("VS Code");
  click("Chrome");
  click("Figma");
  fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
  assert.ok(btn("Pause 0 windows").hasAttribute("disabled"));
});
test("appearance responds to theme, color and side", () => {
  render(<Appearance />);
  for (const item of ["Light", "Peach", "Left", "Hidden"]) {
    click(item);
    assert.equal(btn(item).getAttribute("aria-pressed"), "true");
  }
});
test("feature examples can be explored separately", () => {
  render(<Studio />);
  click("Resume Field notes");
  click("Replay preview");
  click("Right back to line 42");
  click("Preview saved position");
  btn("Back to details");
  click("Wait for a build");
  click("Simulate process exit");
  click("Snooze 15 min");
  screen.getByText("Reminder snoozed");
  click("A starting point for tomorrow");
  btn("Review 2 locations");
  click(/Checkout.tsx/);
  click("Review 3 locations");
  btn("Back to selection");
});
test("emergency restore shows the extra key", () => {
  render(<Shortcuts />);
  click("Bring back all");
  screen.getByText("Shift");
});

test("the illustrated desktop respects the selected group", () => {
  const { container } = render(<Demo />);
  const hidden = (name: string) =>
    container.querySelector(".pane." + name)?.getAttribute("data-away");
  click("Figma");
  click("Pause 2 windows");
  assert.equal(hidden("design"), "false");
  assert.equal(hidden("editor"), "true");
  assert.equal(hidden("paper"), "false");
  click("Review my return");
  click("Pause 2 windows & switch");
  assert.equal(hidden("editor"), "false");
  assert.equal(hidden("paper"), "true");
});
test("the theme preview can be resumed and reset", () => {
  render(<Appearance />);
  click("Resume");
  screen.getByText("3 windows resumed");
  click("Reset");
  btn("Resume");
});
test("tour advances through all four scenes and stops after 16s", (context) => {
  context.mock.timers.enable({ apis: ["setTimeout"] });
  let done = false;
  render(
    <Demo
      tour
      stop={() => {
        done = true;
      }}
    />,
  );
  for (const title of [
    "A client needs an invoice",
    "Back to Product launch",
    "Welcome back",
  ]) {
    act(() => context.mock.timers.tick(4000));
    screen.getByText(title);
  }
  assert.equal(done, false);
  act(() => context.mock.timers.tick(4000));
  assert.equal(done, true);
});
