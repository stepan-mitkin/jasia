const greeting = 'Shorthand: ';
function calculateFoo() {
    self.foo = greeting + self.bar.origin + self.moo;
}
function ctr(moo, url) {
    self.moo = moo;
    self.url = url;
}
async function fetchBar() {
    await pause(500);
    self.bar = {
        url: self.url,
        origin: 'fetchBar'
    };
}
function pause(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}