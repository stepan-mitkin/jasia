var previousActiveItem = undefined;
var divsById = undefined;

function render(container) {
    self.container = container;
}

function setItems(items, activeId) {
    html.clear(self.container);
    self.container.style.overflow = "auto";
    divsById = {};
    for (var item of items) {
        createItem(self.container, item);
    }
    highlightItem(activeId);
}

function createItem(container, item) {
    var div = html.div();
    divsById[item.id] = div;
    div.style.padding = "10px";
    div.style.borderBottom = "1px solid #ccc";
    div.className = "list-item";
    html.addText(div, item.text);
    html.add(container, div);
    div.addEventListener("click", function() {
        clickItem(item.id);
    });
}

function highlightItem(activeId) {
    if (previousActiveItem) {
        divsById[previousActiveItem].className = "list-item";
    }
    previousActiveItem = activeId;
    if (activeId) {
        divsById[activeId].className = "active-list-item";
    }
}

function clickItem(activeId) {
    highlightItem(activeId);
    if (self.onItemClick) {
        self.onItemClick(activeId);
    }
}