import {handleHelloCommand} from "./hello.command.js";

const commands = { 
    "hello": handleHelloCommand
};

export function handleCommand(text) {
    let array = text.split(" ");
    console.log(array);
}

let commandText = array[0];
let cmd = commands[commandText];