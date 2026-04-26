export const Auditor = {
  audit: (app) => {
    return {
      app: {
        width: app.screen.width,
        height: app.screen.height,
      },
      window: {
        width: window.innerWidth,
        height: window.innerHeight,
      },
      device: {
        width: window.screen.width,
        hegiht: window.screen.height,
      },
    };
  },
};

export const TextBuffer = {
  init: (
    args = {
      historyLength: 1,
    },
  ) => {
    TextBuffer.textHistory = [];
    this.settings = args;
  },
  addToHistory: (text) => {
    TextBuffer.textHistory.unshift(text);
    TextBuffer.textHistory.splice(0, TextBuffer.historyLength);
  },
  getBuffer: () => {
    return this.textHistory();
  },
  getSubBuffer: (size) => {
    return this.textHistory.slice(0, size);
  },
};
