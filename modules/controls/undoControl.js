class UndoControl {
  _index = -1;
  history = [];

  get index() {
    return this._index;
  }

  set index(value) {
    this._index = value;
    // change the state of the undo/redo buttons via html attributes
    // this affects the CSS style of the buttons
    if (this.isFirst) {
      select('#undoButton').removeAttribute('clickable');
    } else {
      select('#undoButton').attribute('clickable', '');
    }
    if (this.isLast) {
      select('#redoButton').removeAttribute('clickable');
    } else {
      select('#redoButton').attribute('clickable', '');
    }
  }

  constructor() {
    // initialize the history with a white image
    // without setTimeout, the canvas will be completely blank,
    // which doesn't have any effect on the undo/redo feature
    setTimeout(() => {
      this.saveState();
    });
  }

  get isFirst() {
    return this.index === 0;
  }

  get isLast() {
    return this.index === this.history.length - 1;
  }

  saveState() {
    // if we undo some steps and then draw something new,
    // we need to remove the redo history
    if (!this.isLast) {
      this.history = this.history.slice(0, this.index + 1);
    }

    // instead of using get() function to create a new image,
    // we call createImage() and resize it to resolve pixelDensity issues on MacBook's retina display
    const state = createImage(width * density, height * density);
    state.copy(canvas, 0, 0, width, height, 0, 0, width * density, height * density);
    this.history.push(state);
    this.index++;
  }

  undo() {
    if (this.isFirst) {
      return;
    }
    this.index--;
    this.apply();
  }

  redo() {
    if (this.isLast) {
      return;
    }
    this.index++;
    this.apply();
  }

  apply() {
    // set the canvas to the state of the history
    image(this.history[this.index], 0, 0, canvas.size().width, canvas.size().height);
  }
}
