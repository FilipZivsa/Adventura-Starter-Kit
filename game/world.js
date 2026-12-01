export const world = {
    praha: {
        name: "Praha",
        description: "Královské sídlo nad Vltavou. Na nádvoří Pražského hradu čekají poslové na tvé rozkazy.",
        exits: {
            olomouc: { target: "olomouc", travelTime: 2 },
            lipa: { target: "lipa", travelTime: 2 }
        },
        items: ["královská pečeť", "Royal Sword"]
    },
    olomouc: {
        name: "Olomouc",
        description: "Významné moravské hradiště na křižovatce obchodních a vojenských stezek.",
        exits: {
            praha: { target: "praha", travelTime: 2 },
            wroclaw: { target: "wroclaw", travelTime: 3 }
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
            praha: { target: "praha", travelTime: 3 }
        },
        items: ["pražský groš"]
    }
};