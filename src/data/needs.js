export const needs = {
    water:{
        id: "water",
        name: "Water",
        max: 100,
        drainPerSecond: 1,
        warningThreshold: 25,
        deathCause: "thirst",
        warningText: "You are thirsty and close to death. The game has been paused."
    },
    food:{
        id: "food",
        name: "Food",
        max: 200,
        drainPerSecond: 0, //Drain set to 0 for now, will set later.
        warningThreshold: 25,
        deathCause: "hunger",
        warningText: "You are hungry and close to death. The game has been paused."
    },        
}