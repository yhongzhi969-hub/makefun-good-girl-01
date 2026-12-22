import { mkdirSync, writeFileSync } from "node:fs";

// Good Girl, Inspired: a kitchen perfumery recipe from the public
// notes only (almond, coffee, tuberose, jasmine sambac, tonka bean,
// cacao, vanilla), grams + steps + curing + patch-test safety,
// within 1000 characters, written to /output/entry.txt.
const recipe: string = [
  "GOOD GIRL, INSPIRED — kitchen perfume oil (10 ml)",
  "Almond oil 4.0 g (carrier), coffee absolute 0.6 g, tuberose absolute 0.5 g,",
  "jasmine sambac absolute 0.7 g, tonka bean absolute 0.8 g, cacao absolute 0.6 g,",
  "vanilla absolute 1.0 g, fractionated coconut oil 1.8 g. Total 10.0 g.",
  "Steps: 1) Warm the absolutes in a bain-marie until pourable. 2) Stir coffee,",
  "cacao and tonka into the coconut oil, then vanilla. 3) Add jasmine and tuberose",
  "last, off the heat. 4) Top with almond oil, bottle in dark glass, shake gently.",
  "Cure 14 days in a cool dark cupboard, shaking daily; scent rounds out by week 3.",
  "Safety: patch-test a drop on the inner elbow for 24 h; stop if red or itchy.",
  "External use only, keep from eyes and children; absolutes are potent, never ingest.",
].join("\n");

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
