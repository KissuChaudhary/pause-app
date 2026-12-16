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
import { frame, dock, moment, tools } from "../components/film/frames";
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
  for (const { title, body } of Object.values(tools)) {
    screen.getByRole("heading", { name: title });
    screen.getByText(body);
  }
  assert.equal(container.querySelectorAll("dd").length, 8);
  assert.equal(container.querySelectorAll(".bindings div").length, 7);
  screen.getByText("Shift");
  screen.getByText(/When a quick question/);
  screen.getByRole("heading", { name: "Peek. Pull. Let go." });
  screen.getByText(/Midstep 0.1.2 · Notch 00.8.4/);
  screen.getByText(/Midstep is the new name for Pause/);
  assert.ok(screen.getAllByText("Midstep").length > 0);
  screen.getByRole("heading", {
    name: /The utility notch Windows 11 is missing/,
  });
  for (const title of [
    /Remember the exact line/,
    /Let the terminal call you back/,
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
  assert.equal(container.querySelectorAll(".chapter").length, 6);
  for (const tool of dock) {
    assert.equal(
      screen
        .getByRole("link", { name: "See " + tool.label })
        .getAttribute("href"),
      "#show-" + tool.id,
    );
    const chapter = container.querySelector("#show-" + tool.id)!;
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
test("scrolling back reverses the native demo and restores the hero", () => {
  const positions = Array.from({ length: 301 }, (_, i) => (i - 100) / 100);
  for (const sample of [frame, moment]) {
    const forward = positions.map((p) => sample(p));
    assert.deepEqual(
      forward,
      [...positions]
        .reverse()
        .map((p) => sample(p))
        .reverse(),
    );
    for (const state of forward)
      for (const n of Object.values(state) as number[])
        assert.ok(n >= 0 && n <= 1);
  }
  assert.equal(moment(0.35).action, 0);
  assert.equal(moment(0.65).action, 1);
  assert.equal(moment(1).pointer, 0);
  assert.deepEqual(frame(-1), frame(0));
});
test("six comparisons lead into three jobs before the final category link", () => {
  const { container } = render(<Home />);
  assert.equal(container.querySelectorAll(".comparisons a").length, 6);
  assert.deepEqual(
    [...container.querySelectorAll(".pillarName")].map((el) => el.textContent),
    ["Park & Return", "Drop & Fix", "Ask & Control"],
  );
  assert.equal(
    container.querySelector(".preview .exploreLink")?.getAttribute("href"),
    "/features",
  );
  assert.equal(
    container
      .querySelector(".pitch .releaseInfo a:last-child")
      ?.getAttribute("href"),
    "/#install",
  );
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
  within(faq).getByText(/run Midstep-0.1.2-Setup.exe to install per-user/);
  assert.doesNotMatch(
    container.textContent || "",
    /private preview|private testing/i,
  );
});

test("all download actions link directly to the same public Windows release", () => {
  render(<Home />);
  const filename = "Midstep-0.1.2-Setup.exe";
  const portable = "Midstep-0.1.2-win-x64.zip";
  const releases = "https://github.com/KissuChaudhary/pause-app/releases";
  const downloads = screen.getAllByRole("link", {
    name: /Download Midstep installer free for Windows 11 x64/,
  });
  assert.equal(downloads.length, 3);
  for (const link of downloads) {
    assert.equal(
      link.getAttribute("href"),
      releases + "/download/v0.1.2/" + filename,
    );
    assert.equal(link.getAttribute("download"), filename);
  }
  const portableLinks = screen.getAllByRole("link", { name: "Portable ZIP" });
  assert.equal(portableLinks.length, 2);
  for (const link of portableLinks) {
    assert.equal(
      link.getAttribute("href"),
      releases + "/download/v0.1.2/" + portable,
    );
    assert.equal(link.getAttribute("download"), portable);
  }
  const notes = screen.getAllByRole("link", { name: "v0.1.2" });
  assert.equal(notes.length, 2);
  for (const link of notes)
    assert.equal(link.getAttribute("href"), releases + "/tag/v0.1.2");
});

test("the six sample tools change only their own sample data", () => {
  const { container } = render(<Home />);
  function open(label: string) {
    const dialog = container.querySelector<HTMLDialogElement>(
      "#show-" + label + " dialog",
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
  demo = open("developers");
  click("Jump to terminal");
  demo.getByText("Run the test suite?");
  click("Back to alert");
  demo.getByText("Needs approval");
  click("Close demo");
  demo = open("workspaces");
  click("Pause 3 windows");
  click("Keep for later");
  demo.getByText("Saved for later · Finish the checkout animation");
  click("Resume Figma");
  demo.getByText("2 parked");
  click("Undo");
  demo.getByText("3 parked");
  click("Resume project");
  demo.getByText("Checkout redesign");
  demo.getByText("Saved for later · Finish the checkout animation");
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
  assert.equal(container.querySelectorAll(".categorySet").length, 3);
  assert.equal(container.querySelectorAll(".categorySet a").length, 12);
  assert.equal(
    container.querySelectorAll(".guideSection:has(.appPreview)").length,
    12,
  );
  assert.equal(container.querySelectorAll("#developers img").length, 2);
  assert.equal(
    container.querySelector("#clipboard .guideBadge")?.textContent,
    "Opt-in",
  );
  assert.equal(
    container.querySelectorAll("dt").length,
    collection.reduce((n, g) => n + g.items.length, 0),
  );
  for (const group of collection) {
    const link = screen.getByRole("link", { name: group.name });
    assert.equal(link.getAttribute("href"), "#" + group.id);
    assert.ok(container.querySelector("#" + group.id));
  }
  assert.equal(container.querySelectorAll("#workspaces img").length, 2);
  for (const [query, result] of [
    ["quick pause", "Quick pause"],
    ["keep open", "Keep an app open"],
    ["one window", "Return one window"],
    ["move windows", "Add or move windows"],
    ["pull down", "Pull down to jump"],
    ["ctrl + tab", "Navigate by keyboard"],
  ]) {
    filter(query);
    screen.getByText(result);
    assert.equal(container.querySelectorAll(".appPreview").length, 0);
  }
  filter("Keep for later");
  screen.getByText("Keep for later");
  filter("update baseline");
  screen.getByText("Review changes");
  filter("session snapshots");
  screen.getByText("Control session snapshots");
  filter("OCR");
  screen.getByText("Copy text offline");
  filter("pdf rotate");
  screen.getByText("Rotate and unlock");
  filter("something missing");
  screen.getByText("No matching tools.");
  fireEvent.keyDown(search, { key: "Escape" });
  assert.equal(container.querySelectorAll(".guideSection").length, 12);
});
