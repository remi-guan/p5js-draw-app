class HighlighterTool extends BaseTool {
  // set an icon and a name for the object
  icon = 'assets/tools/highlighter.svg';
  name = 'highlighter';

  _opacity = 20;
  _size = 20;
  _color = 'yellow';

  get colorWithOpacity() {
    const c = color(this.color);
    c.setAlpha(this.opacity);
    return c;
  }

  get opacity() {
    return this._opacity;
  }

  set opacity(value) {
    this._opacity = value;
    this.setColor(this.color);
    this.drawCursor();
  }

  setColor(color) {
    // apply the style
    fill(this.colorWithOpacity);
    stroke(this.colorWithOpacity);
  }

  drawCursor() {
    this.cursor.fill(this.colorWithOpacity);
    this.cursor.circle(this.cursorGraphicsSize / 2, this.cursorGraphicsSize / 2, this.size);
  }
}
