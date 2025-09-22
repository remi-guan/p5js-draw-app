class DrawPopover extends BasePopover {
  name = 'drawPopover';

  constructor(parent, tool) {
    super();
    this.tool = tool;
    this.create(parent);
  }
}
