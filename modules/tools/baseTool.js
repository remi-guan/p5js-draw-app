class BaseTool {
  // each tool should set a name along with its style
  name = '';
  cursor = null;
  popover = null;

  colorsDisabled = false;
  cursorGraphicsSize = 100;

  // set default values for the color and size
  _size = 1;
  _color = colors.basicColors[0]; // first of the basic colors

  // to smoothly draw we'll draw a line from the previous mouse location
  // to the current mouse location. The following values store
  // the locations from the last frame. They are -1 to start with because
  // we haven't started drawing yet.
  previousMouseX = -1;
  previousMouseY = -1;

  constructor() {
    this.cursor = createGraphics(this.cursorGraphicsSize, this.cursorGraphicsSize);
    this.updateCursor();
  }

  updateCursor() {
    this.cursor.clear();
    this.drawCursor();
    cursorControl.graphic = this.cursor;
  }

  drawCursor() {
    this.cursor.fill(this.color);
    this.cursor.circle(this.cursorGraphicsSize / 2, this.cursorGraphicsSize / 2, this.size);
  }

  // use getter/setter to update the UI when the values change
  // with setter we can separate the logic of updating the UI from the logic of updating the value
  get size() {
    return this._size;
  }

  set size(value) {
    this._size = value;
    this.setSize(value);
    this.updateCursor();
  }

  get color() {
    return this._color;
  }

  set color(value) {
    if (this.colorsDisabled) {
      return;
    }
    this._color = value;
    this.setColor(value);
    this.setColorSelected(value);
    this.updateCursor();
  }

  onSelect() {
    this.setSize(this.size);
    this.setColor(this.color);
    this.updateCursor();
    if (this.colorsDisabled) {
      document.querySelector('#colorsNAShade').style.display = 'flex';
      // remove the selected attribute from all colors
      setUnselectedAll('.colorItem');
    } else {
      document.querySelector('#colorsNAShade').style.display = 'none';
      this.setColorSelected(this.color);
    }
  }

  setSize(size) {
    strokeWeight(size);
  }

  setColorSelected(color) {
    // remove the selected attribute from all colors
    setUnselectedAll('.colorItem');

    // if color is custom hex value, don't set the selected attribute
    if (!color.startsWith('#')) {
      // mark the color as selected
      setSelected(`#${color}colorItem`);
    }
  }

  setColor(color) {
    // apply the style
    fill(color);
    stroke(color);
  }

  // basic draw function since most tools are responding to mouse events
  draw() {
    // if the mouse is pressed
    if (mouseIsPressed) {
      // check if they previousX and Y are -1. set them to the current
      // mouse X and Y if they are.
      if (this.previousMouseX === -1) {
        this.previousMouseX = mouseX;
        this.previousMouseY = mouseY;
      }
      // if we already have values for previousX and Y we can draw a line from
      // there to the current mouse location
      else {
        line(this.previousMouseX, this.previousMouseY, mouseX, mouseY);
        this.previousMouseX = mouseX;
        this.previousMouseY = mouseY;
      }
    }
    // if the user has released the mouse we want to set the this.previousMouse values
    // back to -1.
    else {
      this.previousMouseX = -1;
      this.previousMouseY = -1;
    }
  }
}
