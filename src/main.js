import { Application } from "pixi.js";
import { TextBuffer } from "./other";
import { createCommandMenu, createWindow } from "./windowUtil";

(async () => {
  const app = new Application();
  window.app = app;
  await app.init({
    background: "#1a1a1a",
    resizeTo: window,
  });

  // Append the canvas to the HTML document
  document.body.appendChild(app.canvas);

  await app.stage.addChild(createCommandMenu());
})();
