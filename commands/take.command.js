import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";
import { world } from "../game/world.js";

export function takeCommand(args) {
    const itemName = args.join(" ");
    if (!itemName) {
        print("Musíš napsat, co chceš sebrat (např. 'seber Royal Sword').");
        return;
    }

    const place = world[gameState.currentLocation];
    const index = place.items.findIndex(item => item.toLowerCase() === itemName);

    if (index === -1) {
        print(`Thing "${itemName}" doesn't lie here.`);
        return;
    }

    const [takenItem] = place.items.splice(index, 1);
    gameState.inventory.push(takenItem);
    print(`Sebral jsi: ${takenItem}.`);
}