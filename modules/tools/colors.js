// container object for storing the colors. Functions to add new colors and select a color
class Colors {
  name = 'colors';
  basicColors = ['black', 'orange', 'green', 'yellow', 'blue'];

  constructor() {
    this.basicColors.forEach((color) => this.addColor(color));

    // create a colorful gradient for the color palette
    const colorItem = createDiv();
    colorItem.class('colorItem');
    colorItem.id(`${name}colorItem`);
    colorItem.style('background', 'linear-gradient(127deg, red, red, orange, yellow, green, blue, purple)');
    colorItem.parent('colors');

    // Show ColorsPopover
    colorItem.mouseClicked(() => this.popover.show());
  }

  // set the color of the selected tool to be the color of the clicked color
  // assign the color property to call the setter
  colorsItemClick(event) {
    const element = event.target;
    toolbox.selectedTool.color = element.getAttribute('color');
  }

  // add a new color icon to the html page
  addColor(color) {
    const colorItem = createDiv();
    colorItem.class('colorItem');
    colorItem.style('background-color', color);
    colorItem.attribute('color', color);
    colorItem.id(`${color}colorItem`);
    colorItem.parent('colors');
    colorItem.mouseClicked((event) => this.colorsItemClick(event));
  }
}
