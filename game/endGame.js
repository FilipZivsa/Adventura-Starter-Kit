import {print} from "../lib/console/console.mjs";
import { gameState } from "../game/state.js";
import { enemy } from "../game/enemy.js";

export function checkGameStatus() 
{
    if(gameState.hero.health <= 0) {
        gamestate.isGameOver = true;
        print("==========================================");
        print("PROHRA: Král Aegon I. padl a království zůstalo rozdělené.");
        print("Obnov stránku (F5) pro novou hru.");
        print("==========================================");
        return;
    }
    if(gameState.currentLocation === "wroclaw") {
        if(!enemy.defeated) {
           print("Vstoupil jsi do Wrocławi, ale slezští páni se odmítají podřídit, dokud na severu v Lípě vzdoruje Ser Loren One-Eye!");
           return;
        }
    
    gameState.isGameOver = true;
    print("==========================================");
        print(`VÍTĚZSTVÍ! ${gameState.hero.name} sjednotil Čechy, Moravu i Slezsko za ${gameState.hero.daysElapsed} dní!`);
        print("Obnov stránku (F5) pro novou hru.");
        print("==========================================");
                                                }
}
