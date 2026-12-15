const { JSDOM } = require("jsdom");
const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "http://localhost",
  pretendToBeVisual: true,
});
const { window } = dom;
Object.assign(globalThis, {
  window,
  self: window,
  document: window.document,
  HTMLElement: window.HTMLElement,
  Node: window.Node,
  getComputedStyle: window.getComputedStyle,
});
require.extensions[".css"] = (module) => {
  module.exports = new Proxy(
    {},
    { get: (_, key) => (key === "__esModule" ? false : key) },
  );
};
require.extensions[".png"] = (module, path) => {
  module.exports = {
    src: "/" + require("node:path").basename(path),
    width: 1600,
    height: 900,
  };
};
