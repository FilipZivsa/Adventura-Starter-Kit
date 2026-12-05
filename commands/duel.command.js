import { print } from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";
import { enemy } from "../game/enemy.js";
import { checkGameStatus } from "../game/endGame.js";

export function duelCommand() {
    if (!enemy || enemy.location !== gameState.currentLocation || enemy.defeated) {
        print("Tady není žádný nepřítel, se kterým bys mohl bojovat.");
        return;
    }

    const heroDamage = Math.max(10, Math.round(gameState.hero.prowess * 0.4));
    enemy.health = Math.max(0, enemy.health - heroDamage);
    print(`Zasáhl jsi ${enemy.name} za ${heroDamage} poškození! (Nepřítel má ${enemy.health}/${enemy.maxHealth} zdraví)`);

    if (enemy.health <= 0) {
        enemy.defeated = true;
        gameState.hero.prowess += 10;
        print(`Porazil jsi ${enemy.name}! Severní páni uznali tvou sílu (+10 prowess).`);
        return;
    }

    const enemyDamage = Math.max(5, Math.round(enemy.prowess * 0.4));
    gameState.hero.health = Math.max(0, gameState.hero.health - enemyDamage);
    print(`${enemy.name} vrací úder za ${enemyDamage} poškození! (Tvé zdraví: ${gameState.hero.health}/${gameState.hero.maxHealth})`);

    checkGameStatus();
}