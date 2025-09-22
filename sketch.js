// global variables that will store the toolbox, color palette, controls
// for later access from other files
let canvas = null;
let tools = null;
let toolbox = null;
let colors = null;
let cursorControl = null;
let undoControl = null;
let openedPopover = null;

let isClickedOnUI = false;
let density;

function setup() {
  // create a canvas to fill the content div from index.html
  const canvasContainer = select('#content');
  canvas = createCanvas(canvasContainer.size().width, canvasContainer.size().height);
  canvas.parent('content');

  // used to implement the undo/redo feature
  // thanks to Paul's answer: https://stackoverflow.com/a/71233868/5299236 and https://stackoverflow.com/a/69180957/5299236
  density = pixelDensity();

  // run helper functions
  helperFunctions();

  cursorControl = new CursorControl();
  undoControl = new UndoControl();

  // create a toolbox for storing the tools
  // toolbox still needs to be an object for storing the selectedTool
  // which can't be a global value due to that is a value copy instead of a reference copy
  toolbox = new Toolbox();
  ({ tools } = toolbox);

  // create a colors for choosing the color for each tool
  colors = new Colors();
  colors.popover = new ColorsPopover('colors');

  // add the tools to the toolbox
  tools.draw = new DrawTool();
  tools.lineTo = new LineToTool();
  tools.eraser = new EraserTool();
  tools.sprayCan = new SprayCanTool();
  tools.highlighter = new HighlighterTool();

  tools.draw.popover = new DrawPopover('drawtoolsItem', tools.draw);
  tools.eraser.popover = new EraserPopover('erasertoolsItem', tools.eraser);
  tools.lineTo.popover = new LineToPopover('lineTotoolsItem', tools.lineTo);
  tools.sprayCan.popover = new SprayCanPopover('sprayCantoolsItem', tools.sprayCan);
  tools.highlighter.popover = new HighlighterPopover('highlightertoolsItem', tools.highlighter);
  // if no tool is selected (i.e. none have been added so far)
  // make this tool the selected one.
  toolbox.selectTool('draw');
  background(255);
}

function draw() {
  // call the draw function from the selected tool.
  // instead of test with hasOwnProperty, the draw function can be inherited
  if (isClickedOnUI || openedPopover) {
    return;
  }
  // test if the selected tool has a draw method
  // can't use hasOwnProperty because the draw method is inherited
  // so we simply test if the method exists
  if (toolbox.selectedTool?.draw) {
    toolbox.selectedTool.draw();
  } else {
    console.log(toolbox.selectedTool);
    console.error('no draw method');
  }
}

function keyPressed({ key }) {
  // Ctrl+Z and Ctrl+Shift+Z for undo/redo
  if (key === 'z' && keyIsDown(CONTROL)) {
    if (keyIsDown(SHIFT)) {
      undoControl.redo();
    } else {
      undoControl.undo();
    }
  }
}

function mouseReleased() {
  // save the state of the canvas when the mouse is released
  if (!isClickedOnUI) {
    undoControl.saveState();
  }
}

function mousePressed({ target }) {
  // always update is it clicked on the UI or not when mouse pressed
  // this is to prevent the tool from drawing when user clicked on the UI
  isClickedOnUI = target !== canvas.elt;

  // if a popover has been opened and the user didn't click on the popover, hide it
  if (openedPopover && !checkClickedOnPopover(target)) {
    // delay the hiding of the popover to avoid the popover being
    // closed and opened at the same time if the user clicked on the same tool again
    openedPopover.style('display', 'none');
    openedPopover = null;
    cursorControl.update();
  }
}
