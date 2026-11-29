import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";

export function useCommand(args) {
    const itemName = args.join(" ");
    if (!itemName) {
        print("Musíš napsat, co chceš použít (např. 'pouzij léčivé byliny').");
        return;
    }

    const index = gameState.inventory.findIndex(item => item.toLowerCase() === itemName);
    if (index === -1) {
        print(`Věc "${itemName}" v batohu nemáš.`);
        return;
    }

    const item = gameState.inventory[index];

    if (item === "léčivé byliny") {
        if (gameState.hero.health >= gameState.hero.maxHealth) {
            print("Jsi plně zdráv, byliny teď nepotřebuješ.");
            return;
        }
        gameState.hero.health = Math.min(gameState.hero.maxHealth, gameState.hero.health + 30);
        gameState.inventory.splice(index, 1); // Spotřebují se (jedno použití)
        print(`Použil jsi léčivé byliny. Zdraví: ${gameState.hero.health}/${gameState.hero.maxHealth}.`);
    } else if (item === "meč") {
        gameState.hero.militaryPower += 15;
        gameState.inventory.splice(index, 1);
        print(`Připásal sis královský meč. Vojenská síla vzrostla na ${gameState.hero.militaryPower}!`);
    } else {
        print(`Věc "${item}" teď nejde přímo použít.`);
    }
}