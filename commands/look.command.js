import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";
import { world } from "../game/world.js";
import { enemy } from "../game/enemy.js";

export function lookCommand() {
    const place = world[gameState.currentLocation];
    print(`=== ${place.name.toUpperCase()} ===`);
    print(place.description);

    if (enemy.location === gameState.currentLocation && !enemy.defeated) {
        print(`NEPŘÍTEL NA MÍSTĚ: ${enemy.name} (Zdraví: ${enemy.health}/${enemy.maxHealth}, Síla: ${enemy.prowess}) – napiš 'duel'!`);
    }

    const itemsText = place.items.length > 0 ? place.items.join(", ") : "nic tu neleží";
    print(`Věci na místě: ${itemsText}`);

    const exitsText = Object.entries(place.exits)
        .map(([key, info]) => `${key} (${world[info.target].name} – ${info.travelTime} dny)`)
        .join(", ");
    print(`Kudy se dá jít: ${exitsText}`);
}