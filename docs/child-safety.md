# Child-safety policy (all games)

Status: **locked** (2026-12-13). Changing it needs the parents' approval.
Code: `packages/lexicon-fr` (`isBlocked`, `categoryOf`). Agent rules: `AGENTS.md` → "Child-safe content".

## The policy

| Words | Examples | In games |
|---|---|---|
| Body parts, real names | PÉNIS, VULVE, FESSES, SEINS, NOMBRIL | Allowed. Treated **exactly like any other word** (same celebration, no special emphasis). |
| Toilet words | CACA, PIPI, PROUT, PET | Allowed. Treated like any other word. |
| Vulgar words | CUL, CHIER, FOUTRE | Blocked, **neutral**: never suggested, celebrated or pictured; spelled letter by letter if typed. |
| Swears (Québec sacres), insults, slurs | TABARNAK, CON, … | Blocked, neutral (same as above). |
| Sexual, violent words | … | Blocked, neutral (same as above). |

"Neutral" means: no reward, no scolding, no special sound or animation. She can always type any letters.
The game never moralizes; talking about words is the parents' job.

## Pictures

| Source | License | Rules |
|---|---|---|
| OpenMoji | CC BY-SA 4.0 | Default. `npm run pictures`. Candidates via `npm run picture-candidates`, reviewed by a parent. |
| Our own drawings (`art/`) | CC0 | Generic only: no brand logo, character or product look. |
| ARASAAC | CC BY-NC-SA 4.0 | **Non-commercial only.** Own folder `public/pictures/arasaac/` with its `CREDITS.md`, codes `arasaac/<id>`, credit line on the title screen (`npm run check` enforces both). Pictograms flagged sex or violence are never offered. A parent reviews every picture (`npm run arasaac -- review`). Remove the folder and its codes before any commercial use. |

## Why

- **Real names for body parts.** Naître et grandir (Québec): teach the right words ("pénis", "vulve",
  "vagin" rather than nicknames), together with the other body parts, without insisting more on them.
  The Québec Ministry of Education's sexuality-education content for preschool covers external body parts
  including vulve, seins, pénis, scrotum, testicules (recommended, not mandatory, in kindergarten).
- **Toilet humour is a normal phase.** American Academy of Pediatrics (HealthyChildren.org): potty talk
  commonly accompanies toilet training and preschool development; if adults don't focus on it too
  intensely, it passes. Laughing a little about it limits shame.
- **Swear words: stay calm, don't feed the reaction.** Naître et grandir: most young children go through
  a phase of saying swear words, often to see the adult's reaction; respond calmly. A game that rewards
  a swear word with a celebration would feed exactly that, so blocked words get no reaction at all.
- **Hurtful words are never OK.** AAP: profanity directed at another person should never be tolerated,
  hence insults and slurs are blocked (and never suggested).

## Sources

- Naître et grandir — Parler de sexualité avec son enfant (1–3 ans):
  https://naitreetgrandir.com/fr/etape/1_3_ans/viefamille/parler-sexualite-enfant/
- Naître et grandir — Parler de sexualité avec son enfant d'âge scolaire (5–8 ans):
  https://naitreetgrandir.com/fr/etape/5-8-ans/vie-famille/parler-sexualite-enfant-age-scolaire-5-8-ans/
- Naître et grandir — Les gros mots chez l'enfant (3–5 ans):
  https://naitreetgrandir.com/fr/etape/3-5-ans/comportement/ik-naitre-grandir-enfant-gros-mot-sacre-juron/
- Gouvernement du Québec — Éducation à la sexualité: https://www.quebec.ca/education/prescolaire-primaire-et-secondaire/programmes-formations-evaluation/education-sexualite/a-propos
- HealthLink BC — Le développement sexuel: https://www.healthlinkbc.ca/sites/default/files/documents/tfs-sexual-development-fr.pdf
- Toronto Public Health — sexual development by age: https://www.toronto.ca/wp-content/uploads/2025/05/9145-PublicHealthRSHCDevelopmentFr.pdf
- AAP / HealthyChildren.org — Potty Talk: https://www.healthychildren.org/English/ages-stages/toddler/toilet-training/Pages/Potty-Talk.aspx
- AAP / HealthyChildren.org — Swearing: https://www.healthychildren.org/English/family-life/family-dynamics/communication-discipline/pages/Swearing.aspx
