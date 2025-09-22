class EraserPopover extends BasePopover {
  name = 'eraserPopover';

  constructor(parent, tool) {
    super();
    this.tool = tool;
    this.create(parent);
  }
}
