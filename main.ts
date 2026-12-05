import { mkdirSync, writeFileSync } from "node:fs";

// A poem about the last message never sent: typed at 2 a.m., deleted,
// retyped, deleted again. The poem stays with the feeling, not the
// explanation — the blinking cursor, the thumb hovering over send,
// two unsent messages passing each other in the dark between two phones.
const POEM = `It is 2 a.m. and the screen is the only light left in the room.
I have typed it seven times. Seven times I have watched
the cursor blink at the end of a sentence that knows
exactly what it wants and still refuses to be sent.

"I miss you" — three words, too small for the weight they carry,
too honest for a Thursday, too late for a Tuesday.
I add a joke to soften it. I delete the joke.
I add your name. I delete your name.
The draft keeps the shape of my thumb, hovering over send.

Somewhere you are asleep, or awake, or also staring
at a rectangle of light, typing something you will not send either.
Maybe our two unsent messages are passing each other
in the dark between our phones — two small boats
that never learned how to dock.

Morning will come and I will call it nothing,
just a tired thought, just the hour talking.
But the draft will still be there, patient as a kept promise,
one unread sentence holding the whole of what I meant:
come back. Not to how it was. Just — back.
To the version of us that still answers.`;

// The bounty asks for one poem, in English, plain text, at most 2000
// characters, written to /output/entry.txt and nothing else. Guard the
// edges: the poem must be non-empty, inside the limit, free of carriage
// returns, and exactly itself with no leading or trailing blank lines,
// so the file the judge reads is the poem and only the poem.
if (
  POEM.length < 1 ||
  POEM.length > 2000 ||
  POEM !== POEM.trim() ||
  POEM.includes("\r")
) {
  throw new Error(`entry must be one poem of 1-2000 characters, got ${POEM.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");
console.log(POEM);
console.log(`characters: ${POEM.length}`);
