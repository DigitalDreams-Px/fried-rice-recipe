// Crispy-Crust Fried Rice — writes one complete recipe to /output/entry.txt.
// Stdlib only. Run with: node main.ts
// The crust step (step 3) is what sets this apart from plain fried rice.
// Cold day-old rice is essential: it fries instead of steaming.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `CRISPY-CRUST FRIED RICE (serves 2, 15 min)

SAUCE: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp Shaoxing wine, 1/2 tsp sugar, pinch white pepper.
YOU NEED: 3 cups cold day-old rice, 2 eggs, 150g lap cheong, 1 cup peas and corn, 3 spring onions, 3 garlic, 1 tbsp ginger, 1 tbsp chilli crisp, 1 tbsp butter.

1. Wok HIGH, 1 tbsp oil, 30 sec. Scramble eggs 45 sec; set aside.
2. Lap cheong 2 min till crisp. Garlic, ginger, white onion parts, 30 sec.
3. Add rice, press flat, leave 90 sec: the crust forms - the upgrade. Break up, toss 1 min.
4. Sauce around the wok edge, not on the rice; toss 1 min on HIGH.
5. Fold in peas, corn, eggs, butter, chilli crisp; 30 sec. Off heat, stir in onion greens.

VARIATIONS: Prawns for lap cheong (2 min, step 2); smoked tofu + mushrooms for veg.
TIPS: Day-old rice only - fresh rice steams soggy. Wok ripping hot; a crowded wok steams, never fries. Leave the rice alone - stirring kills smoke and crunch.
SERVE: Warm bowls, jammy egg on top.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
