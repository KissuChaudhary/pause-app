import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import Home from "../app/page";
import { frame, beats } from "../components/film/frames";
import { TryDemo } from "../components/TryDemo";
afterEach(cleanup);

test("the complete story, shortcuts, comparisons and answers render before interaction", () => {
  const { container } = render(<Home />);
  assert.equal(
    container.querySelector("details,[role=tab],[aria-pressed]"),
    null,
  );
  for (const [, title, body] of beats) {
    screen.getByRole("heading", { name: title });
    screen.getByText(body);
  }
  assert.equal(container.querySelectorAll("dd").length, 8);
  assert.equal(container.querySelectorAll(".bindings div").length, 4);
  screen.getByText("Shift");
  screen.getByText(/Virtual desktops are handy/);
  for (const title of [
    /Remember the exact line/,
    /Step away from a build/,
    /Three interruptions/,
    /Leave a starting point/,
  ])
    screen.getByRole("heading", { name: title });
  for (const el of container.querySelectorAll('a[href^="#"]'))
    assert.ok(container.querySelector(el.getAttribute("href")!));
});

test("scrolling opens the desktop, parks work, reviews the interruption and brings the project back", () => {
  const scenes = [1.3, 1.8, 3, 3.7, 5].map(frame);
  assert.deepEqual(
    scenes.map((s) => s.chapter),
    [0, 1, 2, 3, 4],
  );
  assert.deepEqual(
    scenes.map((s) => s.park),
    [0, 0, 1, 1, 0],
  );
  assert.deepEqual(
    scenes.map((s) => s.portal),
    [0, 0, 1, 1, 0],
  );
  assert.deepEqual(
    scenes.map((s) => s.invoice),
    [0, 0, 1, 1, 0],
  );
  assert.deepEqual(
    scenes.map((s) => s.select),
    [0, 1, 0, 0, 0],
  );
  assert.deepEqual(
    scenes.map((s) => s.review),
    [0, 0, 0, 1, 0],
  );
  assert.deepEqual(
    scenes.map((s) => s.note),
    [0, 0, 0, 0, 1],
  );
  assert.equal(scenes[4].launchLate, 1);
});
test("scrubbing backwards is deterministic with bounded values and no blank handoff", () => {
  const positions = Array.from({ length: 501 }, (_, i) => i / 100);
  const forward = positions.map(frame);
  assert.deepEqual(forward, positions.reverse().map(frame).reverse());
  for (const values of forward) {
    for (const [key, n] of Object.entries(values))
      if (key !== "chapter") assert.ok(n >= 0 && n <= 1, key);
    assert.ok(values.displayScale >= values.dock);
    assert.ok(!(values.select && values.review));
  }
  assert.deepEqual(frame(-1), frame(0));
  assert.deepEqual(frame(12), frame(5));
});
function openDemo(index: number) {
  const { container } = render(<TryDemo index={index} />);
  const dialog = container.querySelector("dialog")!;
  dialog.showModal = () => dialog.setAttribute("open", "");
  dialog.close = () => {
    dialog.removeAttribute("open");
    fireEvent(dialog, new window.Event("close"));
  };
  fireEvent.click(screen.getByRole("button", { name: "Try it live" }));
  const scene = within(dialog);
  const click = (name: string | RegExp) =>
    fireEvent.click(scene.getByRole("button", { name }));
  return { scene, click, dialog };
}
test("design example follows the proof through a partial switch", () => {
  const { scene, click } = openDemo(1);
  scene.getByDisplayValue("Try the narrower wordmark");
  click("Pause 3 windows");
  click("Review my return");
  click("Proof.pdf");
  click("Pause 1 window & switch");
  assert.match(scene.getByRole("status").textContent || "", /1 window parked/);
  scene.getByText("Try the narrower wordmark");
});
test("research keeps meeting notes open and resets when reopened", () => {
  const { scene, click, dialog } = openDemo(2);
  click("Pause 3 windows");
  click("Review my return");
  click(/Resume only/);
  scene.getByText("Check the sample size in table 3");
  assert.match(
    scene.getByRole("status").textContent || "",
    /All current windows/,
  );
  click("Close demo");
  assert.equal(dialog.open, false);
  fireEvent.click(screen.getByRole("button", { name: "Try it live" }));
  scene.getByDisplayValue("Check the sample size in table 3");
});

test("FAQ explains the free Windows release and the browser demo remains available", () => {
  const { container } = render(<Home />);
  const faq = screen.getByRole("region", {
    name: "Frequently asked questions",
  });
  assert.equal(faq.querySelectorAll("dt").length, 8);
  assert.equal(faq.querySelectorAll("button,summary").length, 0);
  assert.ok(faq.textContent?.includes("stay on your PC"));
  const end = container.querySelector<HTMLElement>("#preview")!;
  within(end).getByRole("button", { name: "Try it live" });
  within(faq).getByText(/All features are included/);
  within(faq).getByText(/run Pause-0.8.0-Setup.exe to install per-user/);
  assert.doesNotMatch(
    container.textContent || "",
    /private preview|private testing/i,
  );
});

test("all download actions link directly to the same public Windows release", () => {
  const { container } = render(<Home />);
  const filename = "Pause-0.8.0-Setup.exe";
  const portable = "Pause-0.8.0-win-x64.zip";
  const releases = "https://github.com/KissuChaudhary/pause-app/releases";
  const downloads = screen.getAllByRole("link", {
    name: /Download Pause installer free for Windows 11 x64/,
  });
  assert.equal(downloads.length, 3);
  for (const link of downloads) {
    assert.equal(
      link.getAttribute("href"),
      releases + "/download/v0.8.0/" + filename,
    );
    assert.equal(link.getAttribute("download"), filename);
  }
  const portableLinks = screen.getAllByRole("link", { name: "Portable ZIP" });
  assert.equal(portableLinks.length, 2);
  for (const link of portableLinks) {
    assert.equal(
      link.getAttribute("href"),
      releases + "/download/v0.8.0/" + portable,
    );
    assert.equal(link.getAttribute("download"), portable);
  }
  const notes = screen.getAllByRole("link", { name: "v0.8.0" });
  assert.equal(notes.length, 2);
  for (const link of notes)
    assert.equal(link.getAttribute("href"), releases + "/tag/v0.8.0");
});
