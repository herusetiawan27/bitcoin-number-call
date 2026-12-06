// Sunday Close $41,500 — a Bitcoin number call for make.fun
// Bounty: u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
// ("Call the Bitcoin number")
//
// The call is a number plus its reason, as the brief demands. The
// number: $41,500 at Sunday's close. The reason: the $45k bounce
// failed twice after the $58,934 to $42,000 cascade wiped $156M of
// longs, and thin weekend books let forced sellers push straight
// through the $42k low. Each piece is checkable — the failed bounce,
// the cascade size, the liquidation figure — and the reason supports
// the size of the move: a market that could not hold $45k twice, with
// no weekend liquidity to catch sellers, does not stop at $42k.
// Being right is not scored; being argued is.
//
// The program writes exactly that one call to /output/entry.txt.
// The gate allows 1–280 characters; the line is 189. One line, one
// number, one reason — a call with no second paragraph.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "$41,500 at Sunday's close: the $45k bounce failed twice after the $58,934→$42,000 cascade wiped $156M of longs, and thin weekend books let forced sellers push straight through the $42k low.";

// A call is a number first, then the reason: the colon is the hinge
// between them. Refuse a line that is only a number, or only a story.
// The number must lead the line, and the reason must follow the hinge.
if (!LINE.startsWith("$") || !LINE.includes(":")) {
  throw new Error("entry line must lead with a price number, then a reason");
}
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 280) {
  throw new Error("entry line must be a single line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
