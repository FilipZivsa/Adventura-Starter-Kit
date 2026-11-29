import { startConsole, print, onInput } from "./lib/console/console.mjs";
import { handleCommand } from "./commands/commandHandler.mjs";
import { lookCommand } from "./commands/look.command.js";

startConsole("#console");

// FP-01: Úvod hry
print("==========================================");
print("          BOHEMIAN THRONES (1186)         ");
print("==========================================");
print("Píše se rok 1186. Jako král Aegon I. z Boleslavi usiluješ o sjednocení království Bohemia s Moravia a Silesia.");
print("Začínáš v Praze. Pro seznam všech příkazů napiš 'napoveda'.");
print("");

lookCommand();
onInput(handleCommand);