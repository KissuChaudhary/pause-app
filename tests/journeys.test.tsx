import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import UpdatesPage from "../app/whats-new/page";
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
  for (const { id, title, body } of Object.values(tools)) {
    if (id === "commands") continue; // the color picker lives on /features
    screen.getByRole("heading", { name: title });
    screen.getByText(body);
  }
  assert.equal(container.querySelectorAll("dd").length, 9);
  assert.equal(container.querySelectorAll(".bindings div").length, 7);
  screen.getByText("Shift");
  screen.getByText(/When a quick question/);
  assert.equal(screen.queryByRole("heading", { name: "Take a detour." }), null);
  assert.ok(screen.getAllByText(/Midstep never answers for you/).length >= 2);
  assert.equal(container.querySelector("#demo"), null);
  assert.equal(
    screen.queryByRole("heading", { name: "That color. Exactly." }),
    null,
  );
  screen.getByRole("heading", { name: /Built to never/ });
  for (const promise of [
    /Never closes a window/,
    /Never answers for you/,
    /Never touches the original/,
  ])
    screen.getByRole("heading", { name: promise });
  assert.equal(
    screen.getByRole("link", { name: "See Catch" }).getAttribute("href"),
    "#catch",
  );
  screen.getByRole("heading", { name: "Peek. Pull. Let go." });
  screen.getByText(/Midstep 0.1.0 installs per user on Windows 11 x64/);
  assert.equal(screen.queryByText(/new name for Pause|Notch 00\./), null);
  assert.ok(screen.getAllByText("Midstep").length > 0);
  screen.getByRole("heading", {
    name: /The utility notch Windows 11 is missing/,
  });
  for (const title of [
    /Switch without losing your place/,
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
  assert.equal(container.querySelectorAll(".pitch .releaseInfo a").length, 0);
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
  assert.equal(faq.querySelectorAll("dt").length, 9);
  assert.equal(faq.querySelectorAll("button,summary").length, 0);
  assert.ok(faq.textContent?.includes("stay on your PC"));
  const end = container.querySelector<HTMLElement>("#preview")!;
  within(end).getByRole("button", { name: "Try it live" });
  within(faq).getByText(/Every feature is included/);
  const install = container.querySelector<HTMLElement>("#install")!;
  assert.match(install.textContent!, /SmartScreen/);
  assert.match(
    install.textContent!,
    /Get-FileHash \.\\Midstep-0\.1\.0-Setup\.exe/,
  );
  assert.match(
    install.textContent!,
    /5815DE5D60F9202318DE5042A18B7CCC874542D14F438CF0F8BB45AA3D3F4449/,
  );
  assert.match(install.textContent!, /doesn’t certify/);
  assert.doesNotMatch(install.textContent!, /turn off|disable/i);
  assert.doesNotMatch(
    container.textContent || "",
    /private preview|private testing|in testing|preview only|not included in|portable|manual setup|coming soon/i,
  );
});

test("all download actions link directly to the same public Windows release", () => {
  for (const Page of [Home, UpdatesPage]) {
    const { container, unmount } = render(<Page />);
    const filename = "Midstep-0.1.0-Setup.exe";
    const releases = "https://github.com/KissuChaudhary/midstep-app-release/releases";
    const downloads = screen.getAllByRole("link", {
      name: /Download Midstep installer free for Windows 11 x64 \(unsigned EXE, 73 MB\)/,
    });
    assert.ok(downloads.length >= 2);
    for (const link of downloads) {
      assert.equal(
        link.getAttribute("href"),
        releases + "/download/v0.1.0/" + filename,
      );
      assert.equal(link.getAttribute("download"), filename);
    }
    for (const info of container.querySelectorAll(".releaseInfo"))
      assert.equal(info.textContent, "Windows 11 x64 · Midstep 0.1.0");
    for (const a of container.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href")!;
      assert.doesNotMatch(
        href,
        /\.zip$|\/archive\/|\/releases\/tag\/|v0\.1\.2|v1\.0\.0/,
        href,
      );
    }
    unmount();
  }
});

test("the sample tools change only their own sample data", () => {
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
  demo = open("developers");
  click("Return to Antigravity");
  demo.getByText("Run the test suite?");
  click("Back to alert");
  demo.getByText("Question waiting");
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

test("Catch is a reversible sample with no desktop access", () => {
  const { container } = render(<Home />);
  const sample = within(container.querySelector<HTMLElement>("#catch")!);
  sample.getByText(/Try the sample/);
  fireEvent.click(sample.getByRole("button", { name: "Shake the files" }));
  sample.getByText(/Catch has both files/);
  fireEvent.click(sample.getByRole("button", { name: "Attach both" }));
  sample.getByText("2 files attached");
  fireEvent.click(sample.getByRole("button", { name: "Try again" }));
  sample.getByRole("button", { name: "Shake the files" });
});

test("the walkthrough links to searchable features and old preview anchors still land", () => {
  const feed = render(<UpdatesPage />);
  const anchors = [
    ...feed.container.querySelectorAll('a[href^="/features#"]'),
  ].map((el) => el.getAttribute("href")!.replace("/features", ""));
  screen.getByRole("heading", { level: 1, name: /Try Midstep/ });
  screen.getByRole("heading", { name: "Your first five minutes" });
  assert.equal(feed.container.querySelectorAll(".firstSteps li").length, 5);
  assert.doesNotMatch(
    feed.container.textContent || "",
    /in testing|preview only|not included|manual setup|planned/i,
  );
  feed.unmount();
  const { container } = render(<Directory />);
  for (const id of anchors) assert.ok(container.querySelector(id), id);
  for (const { id } of collection) {
    assert.ok(container.querySelector("#" + id + "-preview"), id);
  }
  assert.equal(container.querySelectorAll(".futureGroup").length, 0);
  const search = screen.getByRole("textbox", { name: "Search features" });
  for (const [query, title] of [
    ["shake pointer", "Catch files anywhere"],
    ["zoom opacity", "Pin a floating reference"],
    ["dev 3000", "Find a server from search"],
    ["alt arrow", "Reorder without guessing"],
    ["repair startup", "Repair startup and check for updates"],
    ["stop ports", "Stop the right process"],
    ["codex allow alerts", "Connect your coding tools"],
  ]) {
    fireEvent.change(search, { target: { value: query } });
    screen.getByText(title);
  }
  fireEvent.change(search, { target: { value: "manual setup" } });
  screen.getByText("No matching tools.");
});
