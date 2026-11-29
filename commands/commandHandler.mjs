import { print } from "../lib/console/console.mjs";
import { handleHelloCommand } from "./hello.command.js";

const commands = { 
    "hello": handleHelloCommand
};

export function handleCommand(text) {
    // 1. Očistíme mezery na krajích a převedeme na malá písmena
    let cleanText = text.trim().toLowerCase();
    if (cleanText === "") return;

    // 2. Rozdělíme vstup podle mezer na pole slov
    let array = cleanText.split(" ");
    let commandText = array[0]; // první slovo je název příkazu

    // 3. Najdeme funkci v objektu commands
    let cmd = commands[commandText];

    // 4. Pokud příkaz existuje, spustíme ho; jinak vypíšeme chybu
    if (cmd) {
        cmd(array);
    } else {
        print(`Neznámý příkaz: "${commandText}"`);
    }
}