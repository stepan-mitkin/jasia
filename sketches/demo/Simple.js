function calculateFoo() {
    self.foo = self.bar.origin + self.moo;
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
function runMe(moo, url) {
    self.moo = moo;
    self.url = url;    
}