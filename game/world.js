export const world = {
    praha: {
        name: "Praha",
        description: "Královské sídlo nad Vltavou. Na nádvoří Pražského hradu čekají poslové na tvé rozkazy.",
        exits: {
            olomouc: { target: "olomouc", travelTime: 2 },
            lipa: { target: "lipa", travelTime: 8 }
        },
        items: ["královská pečeť", "Royal Sword"]
    },
    olomouc: {
        name: "Olomouc",
        description: "Významné moravské hradiště na křižovatce obchodních a vojenských stezek.",
        exits: {
            praha: { target: "praha", travelTime: 2 },
           wroclaw: {
                target: "wroclaw",
                travelTime: 3,
                requiredItem: "královská pečeť",
                blockedMessage: "Stráže na slezské hranici tě nevpustí dál – chybí ti královská pečeť z Prahy!"
            }
        },
        items: ["léčivé byliny"]
    },
    wroclaw: {
        name: "Wrocław",
        description: "Severní pevnost na řece Odře, strategická brána do Slezska.",
        exits: {
            olomouc: { target: "olomouc", travelTime: 3 }
        },
        items: ["Silesian Shield"]
    },
    lipa: {
        name: "Lipa",
        description: "Důležité hradiště na severu Bohemia.",
        exits: {
            praha: { target: "praha", travelTime: 8 }
        },
        items: ["pražský groš"]
    }
};