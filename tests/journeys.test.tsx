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
import { Directory } from "../components/catalog/Directory";
import { collection } from "../components/catalog/collection";
import { frame, beats, moment, end } from "../components/film/frames";
import { TryDemo } from "../components/TryDemo";
afterEach(cleanup);

test("the complete story, shortcuts, comparisons and answers render before interaction", () => {
  const { container } = render(<Home />);
  assert.equal(
    container.querySelector(
      "#workspaces details,#workspaces [role=tab],#workspaces [aria-pressed]",
    ),
    null,
  );
  for (const { title, body } of beats) {
    screen.getByRole("heading", { name: title });
    screen.getByText(body);
  }
  assert.equal(container.querySelectorAll("dd").length, 8);
  assert.equal(container.querySelectorAll(".bindings div").length, 7);
  screen.getByText("Shift");
  screen.getByText(/When a quick question/);
  screen.getByRole("heading", { name: /A top drawer for Windows/ });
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

test("each dock link leads to a scroll scene with a native before and after", () => {
  const { container } = render(<Home />);
  assert.equal(container.querySelector(".toolSwitch,[role=tab]"), null);
  assert.equal(container.querySelectorAll(".chapter").length, 5);
  for (const tool of beats) {
    assert.equal(
      screen
        .getByRole("link", { name: "See " + tool.label })
        .getAttribute("href"),
      "#show-" + tool.id,
    );
    const chapter = container.querySelector("#scene-" + tool.id)!;
    const shots = [...chapter.querySelectorAll(".nativeShot img")].map((im) =>
      im.getAttribute("src"),
    );
    assert.deepEqual(shots, [
      "/notch/" + tool.before + ".png",
      "/notch/" + tool.after + ".png",
    ]);
    assert.equal(
      chapter.querySelector("a")?.getAttribute("href"),
      "/features#" + tool.id,
    );
  }
});
test("each scroll stop resolves to one tool and the same state in either direction", () => {
  const positions = Array.from({ length: 556 }, (_, i) => i / 100);
  function sample(p: number) {
    return [frame(p), ...beats.map((_, i) => moment(p, i))];
  }
  const forward = positions.map(sample);
  assert.deepEqual(forward, positions.reverse().map(sample).reverse());
  for (const [p, states] of forward.entries()) {
    for (const state of states)
      for (const n of Object.values(state)) assert.ok(n >= 0 && n <= 1);
    if (p >= 75)
      assert.equal(
        states.slice(1).filter((s) => "active" in s && s.active).length,
        1,
      );
  }
  beats.forEach((_, i) => {
    assert.equal(moment(i + 1, i).active, 1);
    assert.equal(moment(i + 1, i).action, 0);
    assert.equal(moment(i + 1.45, i).action, 1);
  });
  assert.deepEqual(frame(-1), frame(0));
  assert.deepEqual(frame(12), frame(end));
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
  within(faq).getByText(/run Pause-0.1-Setup.exe to install per-user/);
  assert.doesNotMatch(
    container.textContent || "",
    /private preview|private testing/i,
  );
});

test("all download actions link directly to the same public Windows release", () => {
  render(<Home />);
  const filename = "Pause-0.1-Setup.exe";
  const portable = "Pause-0.1-win-x64.zip";
  const releases = "https://github.com/KissuChaudhary/pause-app/releases";
  const downloads = screen.getAllByRole("link", {
    name: /Download Pause installer free for Windows 11 x64/,
  });
  assert.equal(downloads.length, 3);
  for (const link of downloads) {
    assert.equal(
      link.getAttribute("href"),
      releases + "/download/v0.1/" + filename,
    );
    assert.equal(link.getAttribute("download"), filename);
  }
  const portableLinks = screen.getAllByRole("link", { name: "Portable ZIP" });
  assert.equal(portableLinks.length, 2);
  for (const link of portableLinks) {
    assert.equal(
      link.getAttribute("href"),
      releases + "/download/v0.1/" + portable,
    );
    assert.equal(link.getAttribute("download"), portable);
  }
  const notes = screen.getAllByRole("link", { name: "v0.1" });
  assert.equal(notes.length, 2);
  for (const link of notes)
    assert.equal(link.getAttribute("href"), releases + "/tag/v0.1");
});

test("the five sample tools change only their own sample data", () => {
  const { container } = render(<Home />);
  function open(label: string) {
    const dialog = container.querySelector<HTMLDialogElement>(
      "#scene-" + label + " dialog",
    )!;
    dialog.showModal = () => dialog.setAttribute("open", "");
    dialog.close = () => {
      dialog.removeAttribute("open");
      fireEvent(dialog, new window.Event("close"));
    };
    fireEvent.click(
      within(dialog.closest("article")!).getByRole("button", { name: /Try/ }),
    );
    return within(dialog);
  }
  let demo = open("capture");
  const click = (name: string) =>
    fireEvent.click(demo.getByRole("button", { name }));
  click("Redact address");
  demo.getByText("Address hidden");
  click("Undo redaction");
  demo.getByText("28 Meadow Lane");
  click("Close demo");
  demo = open("pdf");
  click("Swap PDF order");
  click("Merge 2 PDFs");
  demo.getByText("Estimate + Proposal.pdf");
  click("Edit files");
  demo.getByText("1 · Estimate");
  click("Close demo");
  demo = open("audio");
  click("Mute mic");
  click("Unmute mic");
  fireEvent.change(demo.getByRole("slider"), { target: { value: "36" } });
  demo.getByText("36%");
  click("Close demo");
  demo = open("commands");
  click("#52D88F");
  click("RGB");
  demo.getByText("82, 216, 143");
  click("Close demo");
  demo = open("workspaces");
  click("Pause 3 windows");
  click("Resume project");
  demo.getByText("Checkout redesign");
  for (const link of container.querySelectorAll('a[href^="/features#"]')) {
    assert.ok(
      collection.some((g) => link.getAttribute("href") === "/features#" + g.id),
    );
  }
});

test("every category has a working anchor, and search can narrow and restore the guide", () => {
  const { container } = render(<Directory />);
  const search = screen.getByRole("textbox", { name: "Search features" });
  const filter = (value: string) =>
    fireEvent.change(search, { target: { value } });
  assert.equal(collection.length, 12);
  assert.equal(
    container.querySelectorAll("dt").length,
    collection.reduce((n, g) => n + g.items.length, 0),
  );
  for (const group of collection) {
    const link = screen.getByRole("link", { name: group.name });
    assert.equal(link.getAttribute("href"), "#" + group.id);
    assert.ok(container.querySelector("#" + group.id));
  }
  filter("OCR");
  screen.getByText("Copy text offline");
  filter("pdf rotate");
  screen.getByText("Rotate and unlock");
  filter("something missing");
  screen.getByText("No matching tools.");
  fireEvent.keyDown(search, { key: "Escape" });
  assert.equal(container.querySelectorAll(".guideSection").length, 12);
});
