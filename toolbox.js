// container object for storing the tools. Functions to add new tools and select a tool
function Toolbox() {
  const self = this;
  this.selectedTool = null;

  // using an object proxy to make access to tools easier
  // which calls the function "addTool" automatically,
  // also we can access to the tool later in the "tools" object
  this.tools = new Proxy(
    {},
    {
      set: (target, property, value) => {
        target[property] = value;
        this.addTool(value);
        return true;
      },
    },
  );

  // first time we select a tool,
  // if the tool is clicked again, we show its popover and don't change the selected tool
  const toolbarItemClick = function () {
    const toolName = this.id().split('toolsItem')[0];
    const tool = self.tools[toolName];
    if (self.selectedTool === tool) {
      if (!openedPopover) {
        tool.popover?.show();
      }
    } else {
      self.unselectTools();
      self.selectTool(toolName);
    }

    // call loadPixels to make sure most recent changes are saved to pixel array
    loadPixels();
  };

  // add a new tool icon to the html page
  const addToolIcon = function (icon, name) {
    const toolsItem = createDiv(`<img src='${icon}' alt="${name}"></div>`);
    toolsItem.class('toolsItem');
    toolsItem.id(`${name}toolsItem`);
    toolsItem.parent('tools');
    toolsItem.mouseClicked(toolbarItemClick);
  };

  // add a tool to the tools array
  this.addTool = function (tool) {
    // check that the object tool has an icon and a name
    if (!tool.hasOwnProperty('icon') || !tool.hasOwnProperty('name')) {
      alert('make sure your tool has both a name and an icon');
    }
    addToolIcon(tool.icon, tool.name);
  };

  this.selectTool = function (toolName) {
    const tool = this.tools[toolName];

    // select the tool and highlight it on the toolbar
    this.selectedTool = tool;

    // callback to the tool's onSelect function
    // this is to set color and size to its own values
    tool.onSelect();

    // mark the selected tool on the toolbar
    setSelected(`#${toolName}toolsItem`);
  };

  this.unselectTools = function () {
    // remove any existing borders
    setUnselectedAll('.toolsItem');
  };
}
