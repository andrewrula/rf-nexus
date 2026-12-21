export const needs = {
    water:{
        id: "water",
        name: "Water",
        max: 100,
        drainPerSecond: 1,
        warningThreshold: 25,
        deathMessage: "You collapsed from thirst and have died.",
        warningText: "You are thirsty and close to death. The game has been paused."
    },
    food:{
        id: "food",
        name: "Food",
        max: 200,
        drainPerSecond: 1,
        warningThreshold: 25,
        deathMessage: "You collapsed from hunger and have died.",
        warningText: "You are hungry and close to death. The game has been paused."
    },        
}