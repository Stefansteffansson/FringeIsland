# The inspiration library

**Purpose:** ideas from outside FringeIsland (films, TV series, novels, games, myths, urban legends, real events and the theories behind them) kept as possible inspiration for the universe's back story. One file per idea: a short summary, a one-liner saying what is unique, and two ratings from 1 to 5, for uniqueness and for relevance to FringeIsland.

**Nothing here is canon.** The bible (`../bible--fringeisland-universe.md`) is the only truth about the universe. An idea from this library reaches it only when Stefan promotes it, it becomes a Part 2 candidate in the discovery file, and a discovery session rules on it.

**Start with [`catalogue.md`](catalogue.md):** every idea's one-liner and ratings in one table, most relevant first. `catalogue.csv` holds the same with every field, for spreadsheets and the Discovery Canvas. Both are generated; never edit them by hand.

## Who writes here

The inspiration team: a Claude Code agent team run from its own workshop folder, `D:\WebDev\GitHub\FringeIsland-inspiration`, outside this repo. Only its librarian publishes files here, and only after its checker has passed them. Stefan may edit an idea's `status`, `promoted_to` and `notes` fields by hand. Discovery sessions don't write here. Claude Code's sweep commits what the team publishes; the team never runs git.

This folder is the one exception to the flat-folder rule of `docs/fringeisland-thinking/`: its index is `catalogue.md`, not the folder README.

## File names

`<kind>--<slug>.md`, lowercase ASCII, words joined by single dashes. Kinds: `film`, `tv`, `novel`, `story` (a short story), `comic` (manga, comics and graphic novels), `game`, `myth`, `legend` (folklore, folk songs and lullabies included), `event`, and `idea` (a theory or concept other works borrow). Works carry their first year: `tv--westworld-2016.md`, `idea--bicameral-mind.md`.

## Fields

Every file starts with a block of fields: `id` (I0001…), `title`, `kind`, `year`, `creator`, `origin`, `uniqueness` (1–5), `relevance` (1–5), `one_liner`, `tags`, `touches` (the FringeIsland elements it touches), `roots` (the older ideas it borrows from), `related`, `status`, `promoted_to`, `notes`, `analysed`, `checked`, `sources`. The team's `templates/fields.md` explains each.

**Status:** `new` when published; Stefan moves an idea to `shortlisted`, `promoted` or `dropped`.

## The two scales

| | Uniqueness (against reviewers, audiences, scholars) | Relevance to FringeIsland |
|---|---|---|
| 1 | Familiar premise, little new | Clashes with the universe's core |
| 2 | Known premise with a few fresh parts | The frame doesn't fit; one or two strands are valuable |
| 3 | Borrowed parts in an original combination | Several strands fit; the frame needs real adaptation |
| 4 | Clearly fresh, few precedents | Fits well with some adaptation |
| 5 | Genuinely new; later works borrow from it | Could slot in almost as it is |

## Tier

The analyses rate ideas against deep-bible material, so this folder is deep-bible tier, like the bible: private, and kept out of the story bible.
