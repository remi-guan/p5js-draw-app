class HighlighterPopover extends BasePopover {
  name = 'highlighterPopover';

  sliders = [
    {
      name: 'Cursor Size',
      key: 'size',
      max: 50,
    },
    {
      name: 'Opacity',
      key: 'opacity',
      max: 100,
    },
  ];

  constructor(parent, tool) {
    super();
    this.tool = tool;
    this.create(parent);
  }
}
