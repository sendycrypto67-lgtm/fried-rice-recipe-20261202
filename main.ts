// The Seriously Upgraded Fried Rice Recipe — u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e.
//
// The program writes one fried rice recipe to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// The gate requires UTF-8 text of 1 to 1000 characters, not only white space.
//
// The recipe: a plain bowl of cold day-old rice upgraded with salted egg yolk
// and brown butter. The yolks are mashed to a paste and tossed with the rice
// on high heat, so every grain turns gold, savoury and separate; brown butter
// adds a nutty smell, chilli crunch adds heat, and crispy garlic fried in the
// butter adds crunch. Exact amounts for the sauce, protein, vegetables, egg
// and aromatics, step-by-step cooking with times and heat levels, two
// variation ideas, and three tips for grains that stay separate, smoky and
// never soggy — all inside the gate's 1000 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Golden Salted-Egg Fried Rice — brown butter, chilli crunch, crispy garlic.

1 bowl cold day-old rice, 2 salted egg yolks, 1 tbsp butter, 2 eggs, 150g prawns, 2 spring onions, 3 garlic cloves, 1 tbsp soy sauce, 1 tsp oyster sauce, 1 tsp chilli crunch, 1 tsp sesame oil, 100g peas.

Mash the yolks to a paste. Melt the butter on medium heat until it smells nutty, then fry the sliced garlic 1 minute until gold; lift it out. Scramble the eggs on high heat for 30 seconds; set aside. Sear the prawns 1 minute a side. Add the yolk paste and rice; toss 2 minutes on high heat until every grain turns gold and separate. Add the sauces, peas, eggs and prawns; toss 1 minute. Finish with spring onions, sesame oil, chilli crunch and crispy garlic.

Swap prawns for diced spam or mushrooms; swap chilli crunch for sriracha and peanuts.

Tips: use day-old rice, straight from the fridge. Keep the pan at its hottest and never crowd it. Let the rice sit untouched for 30 seconds between tosses so it smokes.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(
    `recipe is ${RECIPE.length} chars, outside the gate's 1-1000 range`,
  );
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${RECIPE.length} chars) to ${outDir}`);
