// Tell the portfolio when the first actual sketch frame has been drawn.
const originalDraw = draw;
let previewSent = false;
draw = function () {
  originalDraw();
  if (!previewSent && (typeof ready === 'undefined' || ready === true)) {
    previewSent = true;
    if (window.parent !== window) window.parent.postMessage('project-ready', '*');
  }
};
