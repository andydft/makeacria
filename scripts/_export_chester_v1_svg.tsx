import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync } from "fs";
import { MaleBaseCharacter } from "../src/characters/base/MaleBaseCharacter";
import { CHESTER_ORIGINAL_V1 } from "../src/characters/presets/chesterOriginalV1";

const svg = renderToStaticMarkup(
  <MaleBaseCharacter width={512} height={768} {...CHESTER_ORIGINAL_V1} pose={{ eyeOpen: 1, mouthShape: "neutral" }} />
);
writeFileSync("public/reference/chester-original-v1.svg", svg, "utf8");
console.log("ok");
