function HtmlUtils() {
    var unit = {}
    function add(element, child) {
        element.appendChild(child)
    }
    function clear(element) {
        while (element.firstChild) {
            element.removeChild(element.firstChild)
        }
    }
    function addText(element, text) {
        var textNode = document.createTextNode(text)
        element.appendChild(textNode)
    }
    function div() {
        return document.createElement('div')
    }
    function get(id) {
        return document.getElementById(id)
    }
    unit.clear = clear
    unit.add = add
    unit.addText = addText
    unit.div = div
    unit.get = get
    return unit
}
