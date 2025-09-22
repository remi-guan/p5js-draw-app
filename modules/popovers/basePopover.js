class BasePopover {
  // each popover should have a name, this is used to set the class name
  // then we can set the style for the same class name in style.css
  // the name is generated as `${tool.name}Popover`
  name = '';
  tool = null;

  sliders = [
    {
      name: 'Cursor Size',
      key: 'size',
      max: 50,
    },
  ];

  create(parent) {
    if (!parent) {
      throw new Error('Please give a parent');
    }
    let popover;
    if (this.sliders.length && this.tool) {
      popover = createDiv(`
<div class="sliders">
${this.sliders
  .map(
    (slider) => `
  <div class="slider" id="${this.name}${capitalize(slider.key)}Slider">
    <p>${slider.name}: </p>
  </div>
`,
  )
  .join('')}
</div>
<div>
  <p>Cursor Preview: </p>
  <div class="cursorPreview" id="${this.name}CursorPreview" />
</div>
`);
      popover.class(`popover ${this.name} toolPopover`);
      popover.id(this.name);
      popover.parent(parent);
      this.createCursorGraphics();
    } else {
      popover = createDiv();
      popover.class(`popover ${this.name}`);
      popover.id(this.name);
      popover.parent(parent);
    }
  }

  createCursorGraphics() {
    this.sliders.forEach((slider) => {
      const sliderEl = createSlider(1, slider.max, this.tool[slider.key]);
      sliderEl.parent(`${this.name}${capitalize(slider.key)}Slider`);
      sliderEl.style('width', '120px');
      sliderEl.elt.addEventListener('input', (event) => {
        const { value } = event.target;
        this.tool[slider.key] = Number(value);
        this.tool.updateCursor();
      });
    });

    this.tool.cursor.style('display', 'block');
    this.tool.cursor.parent(`${this.name}CursorPreview`);
  }

  show() {
    const popover = select(`.${this.name}`);
    if (popover) {
      popover.style('display', 'flex');
      openedPopover = popover;
    } else {
      alert(`No popover found for the "${this.tool.name}" tool`);
    }
  }
}
