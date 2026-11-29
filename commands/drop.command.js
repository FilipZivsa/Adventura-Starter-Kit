import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";
import { world } from "../game/world.js";

export function dropCommand(args) {
    const itemName = args.join(" ");
    if (!itemName) {
        print("Musíš napsat, co chceš položit (např. 'poloz meč').");
        return;
    }

    const index = gameState.inventory.findIndex(item => item.toLowerCase() === itemName);

    if (index === -1) {
        print(`Věc "${itemName}" v batohu nemáš.`);
        return;
    }

    const [droppedItem] = gameState.inventory.splice(index, 1);
    const place = world[gameState.currentLocation];
    place.items.push(droppedItem);
    print(`Odložil jsi "${droppedItem}" na místě ${place.name}.`);
}