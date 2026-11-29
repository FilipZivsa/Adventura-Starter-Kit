import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";

export function statusCommand() {
    const { name, health, maxHealth, militaryPower, daysElapsed } = gameState.hero;
    print(`Hrdina: ${name}`);
    print(`Zdraví: ${health}/${maxHealth} | Vojenská síla: ${militaryPower} | Čas na cestách: ${daysElapsed} dní`);
}