const { demo } = require("./demo")
const { TriggerRuntime05 } = require("./example05runtime")


var runtime = TriggerRuntime05()
var demoModule = demo(runtime)



async function main() {    
    var simpleObj = demoModule.Simple()
    await simpleObj.runMe(" simple", "grey")
    console.log('runMe done: ', simpleObj.foo)

    var shorthandObj = await demoModule.Shorthand(" shorthand", "yellow")
    console.log('Shorthand done: ', shorthandObj.foo)    

    var obj = demoModule.Distance()
    obj.calculateDistance(10, 20, 20, 50)
    console.log(obj.x1, obj.x2, obj.y1, obj.y2, obj.distance)
}
main().then(() => console.log("All done!"))