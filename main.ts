import { mkdirSync, writeFileSync } from "node:fs";

const face =
  "MIRA,34: long-oval face,tapered jaw,flat cheekbones; almond eyes " +
  "one eye-width apart,straight low brows,narrow straight nose,small full lips,left dimple,3mm left-cheek mole," +
  "warm-olive porous skin,centre-part black jaw-length bob,no fringe";

const styleLight =
  "matte 35mm photo,fine grain,teal/amber/cream only; " +
  "soft 5600K key camera-left 45°,warm rim right,soft shadows,low contrast";

const entry = [
  "SAME-FACE FORMULA: paste FACE+STYLE verbatim, keep seed/reference; edit only {slots}.",
  `FACE:${face}.`,
  `STYLE+LIGHT:${styleLight}.`,
  "TEMPLATE:[FACE]+[STYLE]+{SCENE=studio wall}+{POSE=standing,chin level,gaze lens}+{WARDROBE=cream knit}+{CAMERA=85mm eye-level waist-up}. Negative:new face,plastic skin,extra fingers,neon,flash.",
  "SCENES:1 rainy bookstall+umbrella; 2 night train,gaze out window; 3 dawn rooftop,watering herbs—mole,bob,key-left,grain same in all.",
  "CHECK pass/fail:mole left? eyes/brows/nose/lips same? bob at jaw? key left,rim right? no palette creep? pores+grain,5 fingers/hand? Any fail=reject; fix only that slot,never locks. Swap FACE to reuse.",
].join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
