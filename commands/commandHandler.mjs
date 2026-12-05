
import { print } from "../lib/console/console.mjs";
import { statusCommand } from "./status.command.js";
import { lookCommand } from "./look.command.js";
import { goCommand } from "./go.command.js";
import { takeCommand } from "./take.command.js";
import { dropCommand } from "./drop.command.js";
import { inventoryCommand } from "./inventory.command.js";
import { useCommand } from "./use.command.js";
import { duelCommand } from "./duel.command.js";
import { gameState } from "../game/state.js";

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
   },
    duel: {
        description: "Zaútočí na nepřítele v aktuálním místě.",
        execute: duelCommand
    }
};

export function handleCommand(text) {
    if (gameState.isGameOver) {
        print("Hra již skončila. Obnov stránku (F5), pokud chceš hrát znovu.");
        return;
    }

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