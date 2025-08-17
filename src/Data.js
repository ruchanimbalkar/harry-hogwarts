
const data = {
    // Array of Objects : Hogwarts houses with descriptions and emojis
    hogwartsHouses: [ {
        name: "Gryffindor",
        description: "Gryffindor values bravery, daring, and a strong sense of justice. Its members are often bold and fearless.",
        emoji: "🦁" // Lion
      },
      {
        name: "Hufflepuff",
        description: "Hufflepuff values loyalty, patience, and fairness. Its members are kind, hardworking, and true friends.",
        emoji: "🦡" // Badger
      },
      {
        name: "Ravenclaw",
        description: "Ravenclaw values intelligence and creativity. Its members are wise, curious, and love learning for its own sake.",
        emoji: "🦅" // Eagle
      },
      {
        name: "Slytherin",
        description: "Slytherin values ambition and resourcefulness. Its members are determined, strategic, and often natural leaders.",
        emoji: "🐍" // Snake
      }],
    // Array of Objects : Patronuses with names and matching emojis (where possible)
    patronuses : [
        { name: "Stag", emoji: "🦌" },
        { name: "Otter", emoji: "🦦" },
        { name: "Hare", emoji: "🐇" },
        { name: "Wolf", emoji: "🐺" },
        { name: "Horse", emoji: "🐎" },
        { name: "Dog", emoji: "🐶" },
        { name: "Cat", emoji: "🐱" },
        { name: "Phoenix", emoji: "🔥🕊️" }, // no exact emoji, combo instead
        { name: "Thestral", emoji: "🐴✨" }, // horse + sparkle
        { name: "Doe", emoji: "🦌" },       // same emoji as stag, but works
        { name: "Goat", emoji: "🐐" },
        { name: "Swan", emoji: "🦢" },
        { name: "Fox", emoji: "🦊" }
      ],
    // Array of  Objects :Magical Pets with names and emojis
    pets : [
        { name: "Owl", emoji: "🦉" },
        { name: "Cat", emoji: "🐈" },
        { name: "Rat", emoji: "🐀" },
        { name: "Toad", emoji: "🐸" },
        { name: "Phoenix", emoji: "🔥🕊️" },
        { name: "Dragon", emoji: "🐉" },
        { name: "Hippogriff", emoji: "🦅🐴" }, // eagle + horse
        { name: "Niffler", emoji: "🦦💰" },   // otter + money bag
        { name: "Kneazle", emoji: "🐱✨" },   // magical cat
        { name: "Acromantula", emoji: "🕷️" },
        { name: "Basilisk", emoji: "🐍👑" },  // snake + crown
        { name: "Thestral", emoji: "🐴✨" }
    ],
    //Array of predictions
     predictions : [
        "You will find an unexpected friend today.",
        "A new adventure is coming your way.",
        "Beware of trusting a stranger too quickly.",
        "Your talents will shine in a surprising place.",
        "A magical opportunity will present itself soon.",
        "A secret ally will reveal themselves when you least expect it.",
        "Beware the shadow that follows, but fear not its whispers.",
        "A spark of inspiration will light the path to an unexpected adventure.",
        "The answer you seek is hidden where the moonlight dances.",
        "An old friend carries a message that will change your journey.",
        "Magic stirs in the air tonight; trust in the signs you see.",
        "A choice will soon test your courage and cleverness.",
        "The stars align in your favor, but only if you act with heart.",
        "An enchanted object holds a key to a hidden truth.",
        "A fleeting vision will guide you toward a surprising discovery.",
        "Someone close harbors a secret that will delight or challenge you.",
        "Your talents will shine when least noticed, bringing quiet triumph.",
        "A twist of fate will turn a small mistake into a grand opportunity.",
        "Listen to the whispers of the wind; they carry hints of destiny.",
        "A mysterious letter or note will arrive bearing guidance or warning."
    ]
}

export default data; 
