import { mkdirSync, writeFileSync } from "node:fs";

// Golden 1 kg High-Protein Donuts — one complete recipe for 1 kg of
// high-protein flour. Writes the recipe text to /output/entry.txt.
const recipe = `Golden 1 kg High-Protein Donuts

Mix 1000 g high-protein flour, 11 g instant yeast, 100 g sugar and 12 g salt. Warm 420 ml milk to 38°C, whisk in 4 eggs (200 g), then knead with the dry mix 10 minutes. Rest the dough 15 minutes so the strong flour relaxes, then knead in 80 g soft butter for 2 more minutes until smooth and stretchy (windowpane test). Cover and proof 60 minutes until doubled. Roll 1.5 cm thick, cut rings, and proof 35 minutes until puffy. Fry in oil at 175°C, 75 seconds a side until golden.

Glazes: (1) Classic: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla. (2) Chocolate: 150 g dark chocolate + 40 g butter, melted, + 1 tbsp milk.

Tips: (1) Keep oil at 170-180°C — test with a thermometer or a wooden spoon (steady bubbles = ready); cool oil makes greasy donuts. (2) Do not over-proof — press gently; if the dent springs back slowly, fry now. (3) Drain on a wire rack, never paper towels, so they stay crisp outside, tender inside.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
