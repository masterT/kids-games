# Ideas — Mes lettres magiques

Format: one `##` per idea, a `Status:` line (`idea` | `next` | `in-progress` | `done YYYY-MM-DD` | `dropped`),
then why and notes. Keep the order = priority.

## Hear what a word means
Status: next
After a real word, a button plays a one-sentence definition for a 5-year-old ("La lune brille dans le ciel la nuit.").
- Definitions are written **at dev time** (an LLM drafts them, a parent reviews every one), stored in
  `src/logic/definitions.json`, read by the speech synthesis. Never generated at runtime (offline rule).
- Keep them short (≤ 12 words), concrete, no scary content. Test: every word with a picture has a definition.

## Names of friends from her class
Status: idea
Typing a friend's name ("ÉLOÏSE") is celebrated as **a name**, not a word: "C'est un prénom!", with a person picture.
- **Privacy: other children's names must never be in this repo** (it is public) nor in the deployed site.
  A parents' corner lets us type the names on the phone; they are stored only on that device (`localStorage`).
- Her own name gets its own celebration and is suggested first.
- Names count as words for tile suggestions (so she can find them), but are shown with a capital first letter.

## Bigger word list
Status: next
Generate the recognized words from a children's word-frequency list (Manulex extract), filtered through
`@kids/lexicon-fr` (`isBlocked`). Recognizing thousands of words is fine; only some need a picture.

## Letter tiles from real French statistics
Status: idea
Replace the vowel/consonant heuristic in `suggest.ts` with bigram/trigram frequencies generated from the word list.

## Letter sounds, not only names
Status: idea
Tapping M says "mmm" instead of "èm". Speech synthesis can't do it reliably: record our own voices (her voice too!).

## Allow the "vulgar" category?
Status: done 2026-12-13
Decided with research (docs/child-safety.md): vulgar words stay blocked but neutral (no reward, no scolding).
Body parts with real names and toilet words are recognized like any other word.

## More pictures
Status: idea
Noto Emoji (Apache 2.0) is an alternative or complement to OpenMoji. Browse candidates on Icônes / Iconify.

## Seasonal themes
Status: idea
The Christmas theme (2026-12-20) is seasonal. After the holidays, ask her what comes next (winter, her birthday,
spring…). If themes keep changing, make them switchable (`style.ts` + `decor.json` per theme) instead of rewriting.
