const { fork, spawn, exec } = require("child_process");


setTimeout(() => {
    console.log(1)
}, 1000)

// spawn
spawn("node", ["-e", "console.log(666)"], { stdio: "inherit" });


setTimeout(() => {
    console.log(2)
}, 1000)