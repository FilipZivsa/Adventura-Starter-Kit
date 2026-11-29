/* import { print } from "../lib/console/console.mjs";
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
        shift alt A
        
}
        */
import { print } from "../lib/console/console.mjs";
import { statusCommand } from "./status.command.js";
import { lookCommand } from "./look.command.js";
import { goCommand } from "./go.command.js";
import { takeCommand } from "./take.command.js";
import { dropCommand } from "./drop.command.js";
import { inventoryCommand } from "./inventory.command.js";
import { useCommand } from "./use.command.js";

export const commands = {
    napoveda: {
        description: "Zobrazí seznam všech dostupných příkazů.",
        execute: () => {
            print("--- DOSTUPNÉ PŘÍKAZY ---");
            for (const [name, cmd] of Object.entries(commands)) {
                print(`${name} - ${cmd.description}`);
            }
        }
    },
    stav: {
        description: "Zobrazí jméno, zdraví, vojenskou sílu a uplynulý čas.",
        execute: statusCommand
    },
    rozhlednout: {
        description: "Popíše aktuální místo, věci na zemi a možné cesty.",
        execute: lookCommand
    },
    jdi: {
        description: "Přesune hrdinu do sousedního města (např. 'jdi olomouc').",
        execute: goCommand
    },
    seber: {
        description: "Sebere věc z aktuálního místa do batohu (např. 'seber meč').",
        execute: takeCommand
    },
    poloz: {
        description: "Odloží věc z batohu na aktuálním místě (např. 'poloz meč').",
        execute: dropCommand
    },
    batoh: {
        description: "Vypíše všechny věci, které neseš v batohu.",
        execute: inventoryCommand
    },
    pouzij: {
        description: "Použije věc z batohu (např. 'pouzij léčivé byliny').",
        execute: useCommand
    }
};

export function handleCommand(text) {
    const cleanText = text.trim().toLowerCase();
    if (cleanText === "") return;

    const parts = cleanText.split(/\s+/);
    const commandName = parts[0];
    const args = parts.slice(1);

    const cmd = commands[commandName];
    if (cmd) {
        cmd.execute(args);
    } else {
        print(`Příkazu "${commandName}" nerozumím. Napiš "napoveda" pro seznam příkazů.`);
    }
}