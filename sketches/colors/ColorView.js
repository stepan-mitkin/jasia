var rectangle;

function render(container) {
    html.clear(container);
    rectangle = html.div();
    rectangle.style.position = "absolute";
    rectangle.style.display = "inline-block";
    rectangle.style.top = "10px";
    rectangle.style.left = "10px";
    rectangle.style.right = "10px";
    rectangle.style.bottom = "10px";
    rectangle.style.padding = "20px";
    html.add(container, rectangle);
}

function setColor(color) {
    html.clear(rectangle);
    rectangle.style.backgroundColor = color;
    html.addText(rectangle, color);
}
