import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";
import { world } from "../game/world.js";
import { lookCommand } from "./look.command.js";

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

    gameState.currentLocation = exit.target;
    gameState.hero.daysElapsed += exit.travelTime;

    // FP-06: Nebezpečí na cestách ubere zdraví, ale neklesne pod 0
    const travelDamage = exit.travelTime * 5;
    gameState.hero.health = Math.max(0, gameState.hero.health - travelDamage);

    print(`Vydal ses na cestu. Přesun trval ${exit.travelTime} dny a vyčerpal tě (-${travelDamage} zdraví).`);
    lookCommand();
}