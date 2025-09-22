class CursorControl {
  _graphic = null;
  lastObjectURL = null;

  get graphic() {
    return this._graphic;
  }

  set graphic(cur) {
    this._graphic = cur;
    this.update();
  }

  update() {
    if (this.lastObjectURL) {
      URL.revokeObjectURL(this.lastObjectURL);
    }
    let { width, height } = this.graphic;

    // create an image to resize the graphic to resolve pixelDensity issues
    // which can let the output cursor image not blurry or over-sized
    const image = createImage(width, height);
    image.copy(this.graphic, 0, 0, width, height, 0, 0, width, height);

    // noinspection JSUnresolvedReference
    const url = image.drawingContext.canvas.toDataURL();
    // TODO: test browser compatibility for 50 50 of cursor CSS attribute
    cursor(`url(${url}) 50 50, auto`);
    this.lastObjectURL = url;
  }
}
