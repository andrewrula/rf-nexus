export const actions = {
    drink_water: {
        id: "drink_water",
        name: "Drink Water",
        durationSeconds: 5,
        effects: [
            {type:"restore", resource:"water", amount:30}
        ],
        completeText: "You tip the bottle of water up to your lips, feeling your thirst quench",
    }
}