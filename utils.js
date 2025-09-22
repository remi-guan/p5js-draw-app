// recursively check each parent node to see if it's a popover
function checkClickedOnPopover(target) {
  if (target === document.body) {
    return false;
  }
  return target.classList.contains('popover') || checkClickedOnPopover(target.parentNode);
}

// set the selected attribute to the element
// style is controlled by the css
function setSelected(selector) {
  select(selector).attribute('selected', '');
}

// clear the selected attribute from all elements
// this usually happens when we select a new element from the list
function setUnselectedAll(selector) {
  selectAll(selector).forEach((element) => {
    element.removeAttribute('selected');
  });
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
