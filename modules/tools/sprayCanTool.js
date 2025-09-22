class SprayCanTool extends BaseTool {
  // each tool should set a name along with its style
  name = 'sprayCan';
  icon = 'assets/tools/spray-can.svg';

  points = 13;
  spread = 10;

  drawCursor() {
    this.cursor.stroke(this.color);
    this.cursor.circle(this.cursorGraphicsSize / 2, this.cursorGraphicsSize / 2, this.size);
    this.cursor.noFill();
    this.cursor.circle(this.cursorGraphicsSize / 2, this.cursorGraphicsSize / 2, this.spread * 2);
  }

  draw() {
    if (mouseIsPressed) {
      for (let i = 0; i < this.points; i++) {
        // to make the spray more realistic, we pick a random point in a circle
        const angle = Math.random() * Math.PI * 2;
        const x = Math.cos(angle) * this.spread * Math.random();
        const y = Math.sin(angle) * this.spread * Math.random();
        point(x + mouseX, y + mouseY);
      }
    }
  }
}
