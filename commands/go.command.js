import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";
import { world } from "../game/world.js";
import { lookCommand } from "./look.command.js";
import { checkGameStatus } from "../game/endGame.js";

export function goCommand(args) {
    const destination = args[0];

    if (!destination) {
        print("Musíš zadat cíl cesty (např. 'jdi olomouc').");
        return;
    }

    const currentPlace = world[gameState.currentLocation];
    const exit = currentPlace.exits[destination];

    if (!exit) {
        print(`Z místa ${currentPlace.name} cesta do "${destination}" nevede.`);
        return;
    }


    if (exit.requiredItem && !gameState.inventory.includes(exit.requiredItem)) {
        print(exit.blockedMessage);
        return;
    }


    gameState.currentLocation = exit.target;
    gameState.hero.daysElapsed += exit.travelTime;

    const travelDamage = exit.travelTime * 2;
    gameState.hero.health = Math.max(0, gameState.hero.health - travelDamage);

    print(`Vydal ses na cestu. Přesun trval ${exit.travelTime} dny a vyčerpal tě (-${travelDamage} zdraví).`);
    lookCommand();
    checkGameStatus();
}