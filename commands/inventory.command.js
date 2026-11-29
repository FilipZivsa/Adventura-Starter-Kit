import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";

export function inventoryCommand() {
    if (gameState.inventory.length === 0) {
        print("Tvůj batoh je prázdný.");
        return;
    }

    print(`V batohu neseš: ${gameState.inventory.join(", ")}`);
}