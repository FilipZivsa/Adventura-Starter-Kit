import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";

export function statusCommand() {
    const { name, health, maxHealth, militaryPower, daysElapsed, title } = gameState.hero;
    print(`Hero: ${name}`);
    print(`Health: ${health}/${maxHealth} | Military Strength: ${militaryPower} | Time on the roads: ${daysElapsed} days | Titles: ${title}`);
}