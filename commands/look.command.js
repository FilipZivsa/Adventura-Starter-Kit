import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";
import { world } from "../game/world.js";

export function lookCommand() {
    const place = world[gameState.currentLocation];
    print(`=== ${place.name.toUpperCase()} ===`);
    print(place.description);

    const itemsText = place.items.length > 0 ? place.items.join(", ") : "nic tu neleží";
    print(`Věci na místě: ${itemsText}`);

    // Z objektu exits vytvoříme čitelný seznam cílů včetně doby cesty
    const exitsText = Object.entries(place.exits)
        .map(([key, info]) => `${key} (${world[info.target].name} – ${info.travelTime} dny)`)
        .join(", ");
    print(`Kudy se dá jít: ${exitsText}`);
}