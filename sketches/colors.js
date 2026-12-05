function colors(runtime, html) {
    var unit = {};
    function ColorView() {
        var rectangle;
        var self = {};
        function render(container) {
            html.clear(container);
            rectangle = html.div();
            rectangle.style.position = 'absolute';
            rectangle.style.display = 'inline-block';
            rectangle.style.top = '10px';
            rectangle.style.left = '10px';
            rectangle.style.right = '10px';
            rectangle.style.bottom = '10px';
            rectangle.style.padding = '20px';
            html.add(container, rectangle);
        }
        function setColor(color) {
            html.clear(rectangle);
            rectangle.style.backgroundColor = color;
            html.addText(rectangle, color);
        }
        self.render = render;
        self.setColor = setColor;
        return self;
    }
    unit.ColorView = ColorView;
    function ColorsApp() {
        var self = {};
        function generateColorItems() {
            return [
                {
                    id: '#000000',
                    text: 'Black'
                },
                {
                    id: '#FFFFFF',
                    text: 'White'
                },
                {
                    id: '#FF0000',
                    text: 'Red'
                },
                {
                    id: '#008000',
                    text: 'Green'
                },
                {
                    id: '#0000FF',
                    text: 'Blue'
                },
                {
                    id: '#FFFF00',
                    text: 'Yellow'
                },
                {
                    id: '#00FFFF',
                    text: 'Aqua'
                },
                {
                    id: '#FF00FF',
                    text: 'Fuchsia'
                },
                {
                    id: '#808080',
                    text: 'Gray'
                },
                {
                    id: '#C0C0C0',
                    text: 'Silver'
                },
                {
                    id: '#800000',
                    text: 'Maroon'
                },
                {
                    id: '#808000',
                    text: 'Olive'
                },
                {
                    id: '#00FF00',
                    text: 'Lime'
                },
                {
                    id: '#008080',
                    text: 'Teal'
                },
                {
                    id: '#000080',
                    text: 'Navy'
                },
                {
                    id: '#800080',
                    text: 'Purple'
                },
                {
                    id: '#F0F8FF',
                    text: 'Alice Blue'
                },
                {
                    id: '#FAEBD7',
                    text: 'Antique White'
                },
                {
                    id: '#7FFFD4',
                    text: 'Aquamarine'
                },
                {
                    id: '#F0FFFF',
                    text: 'Azure'
                },
                {
                    id: '#F5F5DC',
                    text: 'Beige'
                },
                {
                    id: '#FFE4C4',
                    text: 'Bisque'
                },
                {
                    id: '#FFEBCD',
                    text: 'Blanched Almond'
                },
                {
                    id: '#8A2BE2',
                    text: 'Blue Violet'
                },
                {
                    id: '#A52A2A',
                    text: 'Brown'
                },
                {
                    id: '#DEB887',
                    text: 'Burlywood'
                },
                {
                    id: '#5F9EA0',
                    text: 'Cadet Blue'
                },
                {
                    id: '#7FFF00',
                    text: 'Chartreuse'
                },
                {
                    id: '#D2691E',
                    text: 'Chocolate'
                },
                {
                    id: '#FF7F50',
                    text: 'Coral'
                },
                {
                    id: '#6495ED',
                    text: 'Cornflower Blue'
                },
                {
                    id: '#FFF8DC',
                    text: 'Cornsilk'
                },
                {
                    id: '#DC143C',
                    text: 'Crimson'
                },
                {
                    id: '#00008B',
                    text: 'Dark Blue'
                },
                {
                    id: '#008B8B',
                    text: 'Dark Cyan'
                },
                {
                    id: '#B8860B',
                    text: 'Dark Goldenrod'
                },
                {
                    id: '#A9A9A9',
                    text: 'Dark Gray'
                },
                {
                    id: '#006400',
                    text: 'Dark Green'
                },
                {
                    id: '#BDB76B',
                    text: 'Dark Khaki'
                },
                {
                    id: '#8B008B',
                    text: 'Dark Magenta'
                },
                {
                    id: '#556B2F',
                    text: 'Dark Olive Green'
                },
                {
                    id: '#FF8C00',
                    text: 'Dark Orange'
                },
                {
                    id: '#9932CC',
                    text: 'Dark Orchid'
                },
                {
                    id: '#8B0000',
                    text: 'Dark Red'
                },
                {
                    id: '#E9967A',
                    text: 'Dark Salmon'
                },
                {
                    id: '#8FBC8F',
                    text: 'Dark Sea Green'
                },
                {
                    id: '#483D8B',
                    text: 'Dark Slate Blue'
                },
                {
                    id: '#2F4F4F',
                    text: 'Dark Slate Gray'
                },
                {
                    id: '#00CED1',
                    text: 'Dark Turquoise'
                },
                {
                    id: '#9400D3',
                    text: 'Dark Violet'
                },
                {
                    id: '#FF1493',
                    text: 'Deep Pink'
                },
                {
                    id: '#00BFFF',
                    text: 'Deep Sky Blue'
                },
                {
                    id: '#696969',
                    text: 'Dim Gray'
                },
                {
                    id: '#1E90FF',
                    text: 'Dodger Blue'
                },
                {
                    id: '#B22222',
                    text: 'Firebrick'
                },
                {
                    id: '#FFFAF0',
                    text: 'Floral White'
                },
                {
                    id: '#228B22',
                    text: 'Forest Green'
                },
                {
                    id: '#DCDCDC',
                    text: 'Gainsboro'
                },
                {
                    id: '#F8F8FF',
                    text: 'Ghost White'
                },
                {
                    id: '#FFD700',
                    text: 'Gold'
                },
                {
                    id: '#DAA520',
                    text: 'Goldenrod'
                },
                {
                    id: '#ADFF2F',
                    text: 'Green Yellow'
                },
                {
                    id: '#F0FFF0',
                    text: 'Honeydew'
                },
                {
                    id: '#FF69B4',
                    text: 'Hot Pink'
                },
                {
                    id: '#CD5C5C',
                    text: 'Indian Red'
                },
                {
                    id: '#4B0082',
                    text: 'Indigo'
                },
                {
                    id: '#FFFFF0',
                    text: 'Ivory'
                },
                {
                    id: '#F0E68C',
                    text: 'Khaki'
                },
                {
                    id: '#E6E6FA',
                    text: 'Lavender'
                },
                {
                    id: '#FFF0F5',
                    text: 'Lavender Blush'
                },
                {
                    id: '#7CFC00',
                    text: 'Lawn Green'
                },
                {
                    id: '#FFFACD',
                    text: 'Lemon Chiffon'
                },
                {
                    id: '#ADD8E6',
                    text: 'Light Blue'
                },
                {
                    id: '#F08080',
                    text: 'Light Coral'
                },
                {
                    id: '#E0FFFF',
                    text: 'Light Cyan'
                },
                {
                    id: '#FAFAD2',
                    text: 'Light Goldenrod Yellow'
                },
                {
                    id: '#D3D3D3',
                    text: 'Light Gray'
                },
                {
                    id: '#90EE90',
                    text: 'Light Green'
                },
                {
                    id: '#FFB6C1',
                    text: 'Light Pink'
                },
                {
                    id: '#FFA07A',
                    text: 'Light Salmon'
                },
                {
                    id: '#20B2AA',
                    text: 'Light Sea Green'
                },
                {
                    id: '#87CEFA',
                    text: 'Light Sky Blue'
                },
                {
                    id: '#778899',
                    text: 'Light Slate Gray'
                },
                {
                    id: '#B0C4DE',
                    text: 'Light Steel Blue'
                },
                {
                    id: '#FFFFE0',
                    text: 'Light Yellow'
                },
                {
                    id: '#32CD32',
                    text: 'Lime Green'
                },
                {
                    id: '#FAF0E6',
                    text: 'Linen'
                },
                {
                    id: '#66CDAA',
                    text: 'Medium Aquamarine'
                },
                {
                    id: '#0000CD',
                    text: 'Medium Blue'
                },
                {
                    id: '#BA55D3',
                    text: 'Medium Orchid'
                },
                {
                    id: '#9370DB',
                    text: 'Medium Purple'
                },
                {
                    id: '#3CB371',
                    text: 'Medium Sea Green'
                },
                {
                    id: '#7B68EE',
                    text: 'Medium Slate Blue'
                },
                {
                    id: '#00FA9A',
                    text: 'Medium Spring Green'
                },
                {
                    id: '#48D1CC',
                    text: 'Medium Turquoise'
                },
                {
                    id: '#C71585',
                    text: 'Medium Violet Red'
                },
                {
                    id: '#191970',
                    text: 'Midnight Blue'
                },
                {
                    id: '#F5FFFA',
                    text: 'Mint Cream'
                },
                {
                    id: '#FFE4E1',
                    text: 'Misty Rose'
                },
                {
                    id: '#FFE4B5',
                    text: 'Moccasin'
                },
                {
                    id: '#FFDEAD',
                    text: 'Navajo White'
                },
                {
                    id: '#FDF5E6',
                    text: 'Old Lace'
                },
                {
                    id: '#6B8E23',
                    text: 'Olive Drab'
                },
                {
                    id: '#FFA500',
                    text: 'Orange'
                },
                {
                    id: '#FF4500',
                    text: 'Orange Red'
                },
                {
                    id: '#DA70D6',
                    text: 'Orchid'
                },
                {
                    id: '#EEE8AA',
                    text: 'Pale Goldenrod'
                },
                {
                    id: '#98FB98',
                    text: 'Pale Green'
                },
                {
                    id: '#AFEEEE',
                    text: 'Pale Turquoise'
                },
                {
                    id: '#DB7093',
                    text: 'Pale Violet Red'
                },
                {
                    id: '#FFEFD5',
                    text: 'Papaya Whip'
                },
                {
                    id: '#FFDAB9',
                    text: 'Peach Puff'
                },
                {
                    id: '#CD853F',
                    text: 'Peru'
                },
                {
                    id: '#FFC0CB',
                    text: 'Pink'
                },
                {
                    id: '#DDA0DD',
                    text: 'Plum'
                },
                {
                    id: '#B0E0E6',
                    text: 'Powder Blue'
                },
                {
                    id: '#663399',
                    text: 'Rebecca Purple'
                },
                {
                    id: '#BC8F8F',
                    text: 'Rosy Brown'
                },
                {
                    id: '#4169E1',
                    text: 'Royal Blue'
                },
                {
                    id: '#8B4513',
                    text: 'Saddle Brown'
                },
                {
                    id: '#FA8072',
                    text: 'Salmon'
                },
                {
                    id: '#F4A460',
                    text: 'Sandy Brown'
                },
                {
                    id: '#2E8B57',
                    text: 'Sea Green'
                },
                {
                    id: '#FFF5EE',
                    text: 'Seashell'
                },
                {
                    id: '#A0522D',
                    text: 'Sienna'
                },
                {
                    id: '#87CEEB',
                    text: 'Sky Blue'
                },
                {
                    id: '#6A5ACD',
                    text: 'Slate Blue'
                },
                {
                    id: '#708090',
                    text: 'Slate Gray'
                },
                {
                    id: '#FFFAFA',
                    text: 'Snow'
                },
                {
                    id: '#00FF7F',
                    text: 'Spring Green'
                },
                {
                    id: '#4682B4',
                    text: 'Steel Blue'
                },
                {
                    id: '#D2B48C',
                    text: 'Tan'
                },
                {
                    id: '#D8BFD8',
                    text: 'Thistle'
                },
                {
                    id: '#FF6347',
                    text: 'Tomato'
                },
                {
                    id: '#40E0D0',
                    text: 'Turquoise'
                },
                {
                    id: '#EE82EE',
                    text: 'Violet'
                },
                {
                    id: '#F5DEB3',
                    text: 'Wheat'
                },
                {
                    id: '#F5F5F5',
                    text: 'White Smoke'
                },
                {
                    id: '#9ACD32',
                    text: 'Yellow Green'
                }
            ];
        }
        function init() {
            var items = generateColorItems();
            var firstColor = items[0].id;
            self.top.setText('Select a color');
            self.colors.setItems(items, firstColor);
            onColorItemClick(firstColor);
        }
        function onColorItemClick(id) {
            self.view.setColor(id);
        }
        function render(container) {
            self.container = container;
            if (self.children.length !== 1) {
                throw new Error('ColorsApp requires exactly 1 child');
            }
            self.children[0].render(container);
        }
        self.children = [];
        var _child1 = ThreePanels({
            top: 50,
            left: 200
        });
        self.children.push(_child1);
        _child1.children = [];
        var _child2 = Header();
        _child1.children.push(_child2);
        self.top = _child2;
        var _child3 = List();
        _child1.children.push(_child3);
        self.colors = _child3;
        _child3.onItemClick = onColorItemClick;
        var _child4 = ColorView();
        _child1.children.push(_child4);
        self.view = _child4;
        self.init = init;
        self.onColorItemClick = onColorItemClick;
        self.render = render;
        return self;
    }
    unit.ColorsApp = ColorsApp;
    function Header() {
        var self = {};
        function render(container) {
            self.container = container;
            container.style.textAlign = 'center';
        }
        function setText(text) {
            html.clear(self.container);
            html.addText(self.container, text);
        }
        self.render = render;
        self.setText = setText;
        return self;
    }
    unit.Header = Header;
    function List() {
        var previousActiveItem = undefined;
        var divsById = undefined;
        var self = {};
        function clickItem(activeId) {
            highlightItem(activeId);
            if (self.onItemClick) {
                self.onItemClick(activeId);
            }
        }
        function createItem(container, item) {
            var div = html.div();
            divsById[item.id] = div;
            div.style.padding = '10px';
            div.style.borderBottom = '1px solid #ccc';
            div.className = 'list-item';
            html.addText(div, item.text);
            html.add(container, div);
            div.addEventListener('click', function () {
                clickItem(item.id);
            });
        }
        function highlightItem(activeId) {
            if (previousActiveItem) {
                divsById[previousActiveItem].className = 'list-item';
            }
            previousActiveItem = activeId;
            if (activeId) {
                divsById[activeId].className = 'active-list-item';
            }
        }
        function render(container) {
            self.container = container;
        }
        function setItems(items, activeId) {
            html.clear(self.container);
            self.container.style.overflow = 'auto';
            divsById = {};
            for (var item of items) {
                createItem(self.container, item);
            }
            highlightItem(activeId);
        }
        self.clickItem = clickItem;
        self.render = render;
        self.setItems = setItems;
        return self;
    }
    unit.List = List;
    function ThreePanels(data) {
        var self = {};
        function ctr(data) {
            self.data = data;
        }
        function render(container) {
            if (self.children.length !== 3) {
                throw new Error('ThreePanels requires exactly 3 children');
            }
            var top = html.div();
            top.style.display = 'inline-block';
            top.style.position = 'absolute';
            top.style.top = '0px';
            top.style.left = '0px';
            top.style.width = '100%';
            top.style.height = self.data.top + 'px';
            html.add(container, top);
            var left = html.div();
            left.style.display = 'inline-block';
            left.style.position = 'absolute';
            left.style.top = self.data.top + 'px';
            left.style.left = '0px';
            left.style.width = self.data.left + 'px';
            left.style.height = 'calc(100% - ' + self.data.top + 'px)';
            html.add(container, left);
            var right = html.div();
            right.style.display = 'inline-block';
            right.style.position = 'absolute';
            right.style.top = self.data.top + 'px';
            right.style.left = self.data.left + 'px';
            right.style.width = 'calc(100% - ' + self.data.left + 'px)';
            right.style.height = 'calc(100% - ' + self.data.top + 'px)';
            html.add(container, right);
            self.children[0].render(top);
            self.children[1].render(left);
            self.children[2].render(right);
        }
        ctr(data);
        self.children = [];
        self.ctr = ctr;
        self.render = render;
        return self;
    }
    unit.ThreePanels = ThreePanels;
    return unit;
}