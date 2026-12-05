# Strategy — "Still in Drafts"

## The poem

A free-verse poem (23 lines, 992 characters) about the last message never sent:
a 2 a.m. draft, typed seven times and deleted seven times, a thumb hovering
over send, and two unsent messages passing each other in the dark between
two phones. The message itself is never quoted in full — only its shape:
"I miss you", a joke added and deleted, a name added and deleted. The poem
ends on the one unread sentence that holds everything: "come back. Not to
how it was. Just — back."

## Why this angle

The judge weighs first how strongly the poem captures the feeling of the
unsent message. The feeling here is not the message's content but the act of
not sending it: the cursor blinking, the thumb hovering, the draft keeping
"the shape of my thumb". The second unsent message — theirs, travelling the
other way — is the poem's one original image: two small boats that never
learned to dock. It makes the loneliness mutual instead of one-sided, which
is what an unsent message actually feels like.

## Craft

Concrete images carry the feeling (screen light, blinking cursor, thumb,
boats) instead of naming it. Repetition with variation drives the rhythm —
"I add... I delete..." twice, then the draft "keeps" what the hand does.
Line breaks fall where the hesitation falls. Nothing explains the feeling;
the last four lines let it land.

## Fit

One poem, in English, original work, 992 characters — inside the sealed
gate's 1–1000 characters. Free verse, plain text, no hateful or explicit
content.

## The program

`main.ts` holds the poem as one constant and writes exactly that text to
`/output/entry.txt` — no network, no extra files, no randomness. It guards
the edges the gate checks: non-empty, at most 1000 characters, no carriage
returns, no leading or trailing blank lines, so the file the judge reads is
the poem and only the poem.
