import { Auditor } from "./other";
import { Graphics, Container, Text } from "pixi.js"; // Ensure you import these from pixi.js

export const createWindow = (
  widthPercentage = 20,
  heightPercentage = widthPercentage,
  style = UI_THEMES.default,
) => {
  const app = window.app;
  const screenData = Auditor.audit(app);
  const width = screenData.app.width;
  const height = screenData.app.height;
  const winWidth = (widthPercentage / 100) * width;
  const winHeight = (heightPercentage / 100) * height;
  const windowContainer = new Container();
  const background = new Graphics()
    .rect(0, 0, winWidth, winHeight)
    .fill(style.fill)
    .stroke(style.stroke);

  windowContainer.addChild(background);

  return windowContainer;
};

export const UI_THEMES = {
  default: {
    fill: { color: 0x333333, alpha: 0.8 },
    stroke: { width: 2, color: 0xffffff, alignment: 1 },
  },
  warning: {
    fill: { color: 0x882222, alpha: 0.9 },
    stroke: { width: 3, color: 0xffcc00 },
  },
  glass: {
    fill: { color: 0xffffff, alpha: 0.2 },
    stroke: { width: 1, color: 0xffffff, alpha: 0.5 },
  },
};

export const TEXT_THEMES = {
  menu: {
    fontFamily: "Arial",
    fontSize: 24,
    fill: 0xffffff,
    align: "center",
  },
};

export const DEFAULT_MARGIN = 16;

export const createCommandMenu = (
  options = ["New Game", "Continue", "Options"],
  widthPercent = 25,
) => {
  const menuContainer = createWindow(widthPercent, 40);
  const bg = menuContainer.children[0];
  const winWidth = bg.width;
  const winHeight = bg.height;
  const menuTextStyle = TEXT_THEMES.menu;

  // 3. Create buttons for each option
  options.forEach((text, index) => {
    const button = new Text({
      text: text,
      style: menuTextStyle,
    });

    // Center horizontally and space out vertically
    button.anchor.set(0.5);
    button.x = winWidth / 2;
    button.y = (winHeight / (options.length + 1)) * (index + 1);

    // 4. Make the text interactive
    button.eventMode = "static";
    button.cursor = "pointer";

    // Hover effects
    button.on("pointerover", () => {
      button.alpha = 0.7;
    });
    button.on("pointerout", () => {
      button.alpha = 1.0;
    });

    // Click logic
    button.on("pointerdown", () => {
      handleMenuSelection(text);
    });

    menuContainer.addChild(button);
  });

  return menuContainer;
};
