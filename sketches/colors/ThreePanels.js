function ctr(data) {
    self.data = data;
}

function render(container) {
    if (self.children.length !== 3) {
        throw new Error("ThreePanels requires exactly 3 children");
    }
    var top = html.div();
    top.style.display = "inline-block";
    top.style.position = "absolute";
    top.style.top = "0px";
    top.style.left = "0px";
    top.style.width = "100%";
    top.style.height = self.data.top + "px";
    html.add(container, top);

    var left = html.div();
    left.style.display = "inline-block";
    left.style.position = "absolute";
    left.style.top = self.data.top + "px";
    left.style.left = "0px";
    left.style.width = self.data.left + "px";
    left.style.height = "calc(100% - " + self.data.top + "px)";
    html.add(container, left);

    var right = html.div();
    right.style.display = "inline-block";
    right.style.position = "absolute";
    right.style.top = self.data.top + "px";
    right.style.left = self.data.left + "px";
    right.style.width = "calc(100% - " + self.data.left + "px)";
    right.style.height = "calc(100% - " + self.data.top + "px)";
    html.add(container, right);

    self.children[0].render(top);
    self.children[1].render(left);
    self.children[2].render(right);
}