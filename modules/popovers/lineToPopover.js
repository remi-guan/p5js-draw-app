class LineToPopover extends BasePopover {
  name = 'lineToPopover';

  constructor(parent, tool) {
    super();
    this.tool = tool;
    this.create(parent);
  }
}
