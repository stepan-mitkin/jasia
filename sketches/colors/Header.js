function render(container) {
    self.container = container;
    container.style.textAlign = "center";
}

function setText(text) {
    html.clear(self.container);
    html.addText(self.container, text);
}