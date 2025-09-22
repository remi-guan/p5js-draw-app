// Displays and handles the color palette.
class ColorsPopover extends BasePopover {
  // set the name to create the popover with this id and classname
  name = 'colorsPopover';

  // a list of web color strings
  colors = [
    'maroon',
    'silver',
    'gray',
    'red',
    'purple',
    'pink',
    'fuchsia',
    'lime',
    'olive',
    'navy',
    'teal',
    'cyan',
    'aqua',
  ];

  constructor(parent) {
    super();
    this.create(parent);
    this.loadColors();
    const colorPicker = createDiv('<p>Custom: <input type="color"></p>');
    colorPicker.class('colorPicker');
    colorPicker.parent('colorsPopover');
    document.querySelector('.colorPicker input').addEventListener('change', (event) => {
      toolbox.selectedTool.color = event.target.value;
    });
  }

  // when a color is clicked on, set the color of the selected tool to be that
  // and update the UI
  colorsItemClick(event) {
    colors.colorsItemClick(event);
  }

  // load in the colors
  loadColors() {
    // set the fill and stroke properties to be black at the start of the programme
    // running
    fill(this.colors[0]);
    stroke(this.colors[0]);

    // for each color create a new div in the html for the colorSwatches
    for (const color of this.colors) {
      const colorID = `${color}colorItem`;

      // using JQuery add the swatch to the palette and set its background color
      // to be the color value.
      const colorSwatch = createDiv();
      colorSwatch.id(colorID);
      colorSwatch.class('colorItem colorSwatches');
      colorSwatch.attribute('color', color);
      colorSwatch.style('background-color', color);
      colorSwatch.parent('colorsPopover');
      colorSwatch.mouseClicked((event) => this.colorsItemClick(event));
    }
  }
}
