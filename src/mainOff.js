import { Application, Container, Text, TextStyle } from "pixi.js";
import { Auditor, myTarget } from "./other.js";

(async () => {
  // 1. Initialize the PixiJS Application
  const app = new Application();
  await app.init({
    background: "#1a1a1a",
    resizeTo: window,
  });

  // Append the canvas to the HTML document
  document.body.appendChild(app.canvas);

  // 2. Create Containers (Think of these as layers or screens)
  const titleScreen = new Container();
  const gameScreen = new Container();

  // Hide the game screen initially
  gameScreen.visible = false;

  // Add both screens to the main stage
  app.stage.addChild(titleScreen);
  app.stage.addChild(gameScreen);

  // --- TITLE SCREEN SETUP ---

  // Style for the main title
  const titleStyle = new TextStyle({
    fontFamily: "Arial",
    fontSize: 72,
    fontWeight: "bold",
    fill: "#ffffff",
  });

  const titleText = new Text({ text: "APP", style: titleStyle });
  titleText.anchor.set(0.5); // Center the anchor point
  titleText.x = app.screen.width / 2;
  titleText.y = app.screen.height / 3;
  titleScreen.addChild(titleText);

  // Menu options style
  const menuStyle = new TextStyle({
    fontFamily: "Arial",
    fontSize: 32,
    fill: "#ffffff",
  });

  // Helper function to create menu buttons
  const createMenuButton = (label, yOffset, onClick) => {
    const button = new Text({ text: label, style: menuStyle });
    button.anchor.set(0.5);
    button.x = app.screen.width / 2;
    button.y = app.screen.height / 2 + yOffset;

    if (onClick) {
      // Enable interactivity in PixiJS v8
      button.eventMode = "static";
      button.cursor = "pointer";

      // Hover effects
      button.on("pointerover", () => {
        button.style.fill = "#ffcc00";
      });
      button.on("pointerout", () => {
        button.style.fill = "#ffffff";
      });

      // Click action
      button.on("pointerdown", onClick);
    } else {
      // Visually dim inactive buttons
      button.alpha = 0.5;
    }

    return button;
  };

  // Create the three buttons
  const btnNewGame = createMenuButton("New Game", 0, () => {
    // Swap visibility
    titleScreen.visible = false;
    gameScreen.visible = true;
  });

  const btnContinue = createMenuButton("Continue", 50, null); // null onClick means it does nothing
  const btnOptions = createMenuButton("Options", 100, null);

  // Add buttons to the title screen
  titleScreen.addChild(btnNewGame);
  titleScreen.addChild(btnContinue);
  titleScreen.addChild(btnOptions);

  // --- GAME SCREEN SETUP ---

  const gameText = new Text({ text: `Go Fuck ${myTarget}`, style: titleStyle });
  gameText.anchor.set(0.5);
  gameText.x = app.screen.width / 2;
  gameText.y = app.screen.height / 2;

  gameScreen.addChild(gameText);
  console.log(await Auditor.audit(app));
})();
