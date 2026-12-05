function demo(runtime) {
    var unit = {};
    function Distance() {
        var _triggers_ = {
            chooseLineType: {
                fun: chooseLineType,
                rank: 3
            },
            printResult: {
                fun: printResult,
                rank: 4
            }
        };
        var self = {};
        function calculateDistance(x1, y1, x2, y2) {
            var _plan_ = {};
            _plan_['chooseLineType'] = true;
            _plan_['printResult'] = true;
            self.x1 = x1;
            self.y1 = y1;
            self.x2 = x2;
            self.y2 = y2;
            runtime.runTriggers(_plan_, _triggers_);
        }
        function chooseLineType(_plan_) {
            if (self.x1 === undefined || self.x2 === undefined || self.y1 === undefined || self.y2 === undefined) {
                return true;
            }
            var dx, dy;
            if (self.y1 === self.y2) {
                reportShortcut(true);
                _plan_['printResult'] = true;
                self.distance = Math.abs(self.x1 - self.x2);
            } else {
                if (self.x1 === self.x2) {
                    reportShortcut(false);
                    _plan_['printResult'] = true;
                    self.distance = Math.abs(self.y1 - self.y2);
                } else {
                    dx = self.x2 - self.x1;
                    dy = self.y2 - self.y1;
                    _plan_['printResult'] = true;
                    self.distance = Math.sqrt(dx * dx + dy * dy);
                }
            }
            runtime.runTriggers(_plan_, _triggers_);
        }
        function printResult() {
            if (self.distance === undefined || self.x1 === undefined || self.x2 === undefined || self.y1 === undefined || self.y2 === undefined) {
                return true;
            }
            if (self.distance > 100) {
                console.log('The distance is long', self.x1, self.y1, self.x2, self.y2, self.distance);
            } else {
                console.log('The distance is short', self.x1, self.y1, self.x2, self.y2, self.distance);
            }
        }
        function reportShortcut(horizontal) {
            if (horizontal) {
                console.log('Horizontal shortcut');
            } else {
                console.log('Vertical shortcut');
            }
        }
        self.calculateDistance = calculateDistance;
        return self;
    }
    unit.Distance = Distance;
    async function Shorthand(moo, url) {
        var _triggers_ = {
            calculateFoo: {
                fun: calculateFoo,
                rank: 4
            },
            fetchBar: {
                fun: fetchBar,
                rank: 3
            }
        };
        const greeting = 'Shorthand: ';
        var self = {};
        function calculateFoo(_plan_) {
            if (self.bar === undefined || self.moo === undefined) {
                return true;
            }
            self.foo = greeting + self.bar.origin + self.moo;
        }
        async function ctr(moo, url) {
            var _plan_ = {};
            _plan_['calculateFoo'] = true;
            self.moo = moo;
            _plan_['fetchBar'] = true;
            self.url = url;
            await runtime.runTriggersAsync(_plan_, _triggers_);
        }
        async function fetchBar(_plan_) {
            if (self.url === undefined) {
                return true;
            }
            await pause(500);
            _plan_['calculateFoo'] = true;
            self.bar = {
                url: self.url,
                origin: 'fetchBar'
            };
            runtime.runTriggers(_plan_, _triggers_);
        }
        function pause(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
        await ctr(moo, url);
        self.ctr = ctr;
        return self;
    }
    unit.Shorthand = Shorthand;
    function Simple() {
        var _triggers_ = {
            calculateFoo: {
                fun: calculateFoo,
                rank: 4
            },
            fetchBar: {
                fun: fetchBar,
                rank: 3
            }
        };
        var self = {};
        function calculateFoo(_plan_) {
            if (self.bar === undefined || self.moo === undefined) {
                return true;
            }
            self.foo = self.bar.origin + self.moo;
        }
        async function fetchBar(_plan_) {
            if (self.url === undefined) {
                return true;
            }
            await pause(500);
            _plan_['calculateFoo'] = true;
            self.bar = {
                url: self.url,
                origin: 'fetchBar'
            };
            runtime.runTriggers(_plan_, _triggers_);
        }
        function pause(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
        async function runMe(moo, url) {
            var _plan_ = {};
            _plan_['calculateFoo'] = true;
            self.moo = moo;
            _plan_['fetchBar'] = true;
            self.url = url;
            await runtime.runTriggersAsync(_plan_, _triggers_);
        }
        self.runMe = runMe;
        return self;
    }
    unit.Simple = Simple;
    return unit;
}
module.exports = { demo: demo };