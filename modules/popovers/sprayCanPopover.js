class SprayCanPopover extends BasePopover {
  name = 'sprayCanPopover';

  sliders = [
    {
      name: 'Spread Size',
      key: 'spread',
      max: 50,
    },
    {
      name: 'Points',
      key: 'points',
      max: 60,
    },
  ];

  constructor(parent, tool) {
    super();
    this.tool = tool;
    this.create(parent);
  }
}
