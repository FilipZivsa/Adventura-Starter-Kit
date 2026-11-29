import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";
import { world } from "../game/world.js";
import { lookCommand } from "./look.command.js";

export function goCommand(args) {
    // args[0] je druhé slovo zadané hráčem (např. u "jdi olomouc" je args[0] === "olomouc")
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

    print(`Vydal ses na cestu. Přesun trval ${exit.travelTime} dny.`);
    lookCommand();
}