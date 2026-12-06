# Converting Game Data to a Shared JSON Format

The goal is a single JSON schema that both games can use, so your display code
never needs to know which game it's rendering — it just reads the same fields.

---

## The Core Idea: One Schema, Two Games

Both games have named **sections** (e.g. "badges", "Kokiri Forest") that
contain **items** you can track. The key insight is that every item in both
games can be described with three fields:

| Field | Purpose |
|-------|---------|
| `name` | The item or location name |
| `current` | How many you have so far |
| `total` | The maximum possible |

For items without a numeric count (like badge locations or recipes), `total`
is `1` and `current` starts at `0` — it acts as a simple checkbox.

---

## The Shared JSON Structure

```json
{
  "id": "unique-game-id",
  "title": "Full Game Title",
  "sections": [
    {
      "id": "section-id",
      "label": "Section Display Name",
      "subsections": [
        {
          "id": "subsection-id",
          "label": "Subsection Label",
          "items": [
            {
              "id": "item-id",
              "name": "Item or location name",
              "note": "Optional hint or location info",
              "current": 0,
              "total": 1
            }
          ]
        }
      ]
    }
  ]
}
```

- **`subsections`** is optional. If a section has no sub-grouping (e.g. "adult"
  / "child"), just put `items` directly on the section.
- **`note`** is optional. Use it for location hints, prices, or instructions.
- **`id`** fields are for your code to reference items without relying on
  display strings.

---

## Zelda: Ocarina of Time — JSON

Zelda's data groups items by **area → age (child/adult) → collectible type**.
Each collectible type becomes an item with a `current`/`total` count.

```json
{
  "id": "zelda-oot-remake",
  "title": "The Legend of Zelda: Ocarina of Time Remake",
  "sections": [
    {
      "id": "kokiri-forest",
      "label": "1. Kokiri Forest",
      "subsections": [
        {
          "id": "kokiri-forest-child",
          "label": "Child",
          "items": [
            { "id": "kf-child-hidden-holes",   "name": "Hidden Holes",    "current": 0, "total": 1 },
            { "id": "kf-child-skulltulas",     "name": "Gold Skulltulas", "current": 0, "total": 1 },
            { "id": "kf-child-chests",         "name": "Treasure Chests", "current": 0, "total": 5 }
          ]
        },
        {
          "id": "kokiri-forest-adult",
          "label": "Adult",
          "items": []
        }
      ]
    },
    {
      "id": "great-deku-tree",
      "label": "2. Great Deku Tree",
      "subsections": [
        {
          "id": "deku-child",
          "label": "Child",
          "items": [
            { "id": "deku-child-events",    "name": "Completed Events", "current": 0, "total": 1 },
            { "id": "deku-child-skulltulas","name": "Gold Skulltulas",  "current": 0, "total": 4 },
            { "id": "deku-child-chests",    "name": "Treasure Chests",  "current": 0, "total": 0 }
          ]
        },
        {
          "id": "deku-adult",
          "label": "Adult",
          "items": [
            { "id": "deku-adult-na", "name": "N/A", "current": 0, "total": 0 }
          ]
        }
      ]
    },
    {
      "id": "lost-woods",
      "label": "3. Lost Woods",
      "subsections": [
        {
          "id": "lost-woods-child",
          "label": "Child",
          "items": [
            { "id": "lw-child-holes",      "name": "Hidden Holes",    "current": 0, "total": 3 },
            { "id": "lw-child-soil",       "name": "Fresh Soil",      "current": 0, "total": 2 },
            { "id": "lw-child-scrubs",     "name": "Business Scrubs", "current": 0, "total": 5 },
            { "id": "lw-child-skulltulas", "name": "Gold Skulltulas", "current": 0, "total": 2 },
            { "id": "lw-child-hearts",     "name": "Pieces of Heart", "current": 0, "total": 2 }
          ]
        },
        {
          "id": "lost-woods-adult",
          "label": "Adult",
          "items": [
            { "id": "lw-adult-holes",      "name": "Hidden Holes",    "current": 0, "total": 3 },
            { "id": "lw-adult-soil",       "name": "Fresh Soil",      "current": 0, "total": 2 },
            { "id": "lw-adult-scrubs",     "name": "Business Scrubs", "current": 0, "total": 5 },
            { "id": "lw-adult-skulltulas", "name": "Gold Skulltulas", "current": 0, "total": 1 },
            { "id": "lw-adult-chests",     "name": "Treasure Chests", "current": 0, "total": 1 }
          ]
        }
      ]
    }
  ]
}
```

---

## Paper Mario: TTYD — JSON

Paper Mario has flat sections (badges, recipes, etc.) with no child/adult
split. Each individual entry becomes one item. Non-countable entries (like
badge locations) use `total: 1` as a checkbox.

```json
{
  "id": "paper-mario-ttyd-remake",
  "title": "Paper Mario: The Thousand-Year Door Remake",
  "sections": [
    {
      "id": "badges",
      "label": "1. Badges",
      "items": [
        { "id": "badge-all-or-nothing", "name": "All or Nothing",  "note": "Palace of Shadow; room with randomly protruding spikes",           "current": 0, "total": 1 },
        { "id": "badge-attack-fx-b",    "name": "Attack FX B",     "note": "Reward for completing the '???/Elusive Badge' Trouble",            "current": 0, "total": 1 },
        { "id": "badge-attack-fx-g",    "name": "Attack FX G",     "note": "Hooktail Castle; jail cell accessible via Mario's Paper form",     "current": 0, "total": 1 },
        { "id": "badge-attack-fx-p",    "name": "Attack FX P",     "note": "Charlieton (144 coins)",                                           "current": 0, "total": 1 },
        { "id": "badge-attack-fx-r",    "name": "Attack FX R",     "note": "Lovely Howz of Badges, after Chapter 6 (80 coins)",               "current": 0, "total": 1 }
      ]
    },
    {
      "id": "tattle-log",
      "label": "2. Tattle Log",
      "items": [
        { "id": "tattle-goomba",       "name": "Goomba",       "note": "Rogueport Underground / Petal Meadows / Glitz Pit / Riverside Station", "current": 0, "total": 1 },
        { "id": "tattle-paragoomba",   "name": "Paragoomba",   "note": "Rogueport Underground / Petal Meadows / Hooktail Castle",               "current": 0, "total": 1 },
        { "id": "tattle-spiky-goomba", "name": "Spiky Goomba", "note": "Rogueport Underground / Petal Meadows / Hooktail Castle",               "current": 0, "total": 1 },
        { "id": "tattle-hyper-goomba", "name": "Hyper Goomba", "note": "Twilight Trail",                                                        "current": 0, "total": 1 },
        { "id": "tattle-h-paragoomba", "name": "H. Paragoomba","note": "Twilight Trail",                                                        "current": 0, "total": 1 }
      ]
    },
    {
      "id": "sprites",
      "label": "3. Sprites",
      "items": [
        { "id": "sprite-hooktail-1",        "name": "Hooktail Castle #1",        "note": "By the last window on the north side of the room with the flippable stairs", "current": 0, "total": 1 },
        { "id": "sprite-hooktail-2",        "name": "Hooktail Castle #2",        "note": "On the left of the storage room on the third floor",                          "current": 0, "total": 1 },
        { "id": "sprite-hooktail-3",        "name": "Hooktail Castle #3",        "note": "Near the door to the open area on the fourth floor",                          "current": 0, "total": 1 },
        { "id": "sprite-rogueport-underground", "name": "Rogueport Underground", "note": "On the left ledge in the Thousand-Year Door room",                            "current": 0, "total": 1 },
        { "id": "sprite-boggly-woods",      "name": "Boggly Woods",              "note": "To the left of the airplane panel in the flying area",                        "current": 0, "total": 1 }
      ]
    },
    {
      "id": "trouble-center",
      "label": "4. Trouble Center",
      "items": [
        { "id": "trouble-need-a-key",         "name": "Need a key! (Garf)",          "note": "Retrieve Garf's house key from the Badge Shop entrance; return to Garf",                                                                        "current": 0, "total": 1 },
        { "id": "trouble-safe-delivery",      "name": "Safe delivery... (McGoomba)", "note": "Find McGoomba behind Zess T.'s. Deliver package to Goomfrey outside Frankly's. Return to McGoomba",                                             "current": 0, "total": 1 },
        { "id": "trouble-competitor-research","name": "Competitor research! (Arfur)","note": "Find Arfur in front of Trouble Center. Tell him prices: Fire Flower=10, Sleepy Sheep=8, Tasty Tonic=3 coins",                                  "current": 0, "total": 1 },
        { "id": "trouble-find-this-guy",      "name": "Find this guy! (Goomther)",   "note": "Talk to Goomther, chase Larson from Merlon's back area → docks → back alley. Return to Goomther",                                              "current": 0, "total": 1 },
        { "id": "trouble-hit-me",             "name": "Hit me, please! (Mousimilian)","note": "Find Mousimilian in Rogueport Square; hammer him until he remembers",                                                                           "current": 0, "total": 1 }
      ]
    },
    {
      "id": "recipes",
      "label": "5. Recipes",
      "items": [
        { "id": "recipe-choco-cake",    "name": "Choco Cake",    "note": "Cake Mix + Inky Sauce — Restores 5 HP and 15 FP",                             "current": 0, "total": 1 },
        { "id": "recipe-coco-candy",    "name": "Coco Candy",    "note": "Cake Mix + Coconut — Restores 3 HP and 15 FP",                                "current": 0, "total": 1 },
        { "id": "recipe-coconut-bomb",  "name": "Coconut Bomb",  "note": "Coconut + Fire Flower — Inflicts damage on an enemy",                         "current": 0, "total": 1 },
        { "id": "recipe-couples-cake",  "name": "Couple's Cake", "note": "Snow Bunny + Spicy Soup — Regenerates HP slowly; eaten by Mario and partner", "current": 0, "total": 1 },
        { "id": "recipe-courage-meal",  "name": "Courage Meal",  "note": "Courage Shell + Zess Dinner — Inflicts damage on an enemy",                   "current": 0, "total": 1 }
      ]
    },
    {
      "id": "star-pieces",
      "label": "6. Star Pieces",
      "items": [
        { "id": "star-rogueport-1",           "name": "Rogueport #1",           "note": "Behind the crates near the east exit of Rogueport Square",          "current": 0, "total": 1 },
        { "id": "star-rogueport-2",           "name": "Rogueport #2",           "note": "Behind the mattress in the house near the east exit of Rogueport Square", "current": 0, "total": 1 },
        { "id": "star-rogueport-3",           "name": "Rogueport #3",           "note": "On the northwest area of the roof of Zess T.'s house",              "current": 0, "total": 1 },
        { "id": "star-rogueport-4",           "name": "Rogueport #4",           "note": "On top of a crate behind Professor Frankly's house",                 "current": 0, "total": 1 },
        { "id": "star-rogueport-underground", "name": "Rogueport Underground",  "note": "Behind the pillar next to Dazzle",                                   "current": 0, "total": 1 }
      ]
    },
    {
      "id": "misc",
      "label": "7. Misc",
      "items": []
    }
  ]
}
```

---

## Why This Works with the Same Display Code

Your renderer only needs to handle three patterns:

1. **A section with `subsections`** — render each subsection label, then its items.
2. **A section with `items` directly** — render items straight under the section label.
3. **An item** — show `name`, optionally `note`, and a `current / total` counter
   (or a checkbox if `total === 1`).

Both game files conform to the same top-level shape (`id`, `title`, `sections`),
so your code can load either file and render it without any game-specific logic.

### Pseudocode example

```js
function renderGame(game) {
  show(game.title)

  for (const section of game.sections) {
    show(section.label)

    if (section.subsections) {
      for (const sub of section.subsections) {
        show(sub.label)
        renderItems(sub.items)
      }
    } else {
      renderItems(section.items)
    }
  }
}

function renderItems(items) {
  for (const item of items) {
    if (item.total === 1) {
      showCheckbox(item.name, item.current === 1, item.note)
    } else {
      showCounter(item.name, item.current, item.total, item.note)
    }
  }
}
```

---

## Tips for Extending the Data

- **Adding a new area (Zelda):** copy any existing section block, change the
  `id` and `label`, and fill in the `subsections` and `items`.
- **Adding a new category (Paper Mario):** add a new section object with a flat
  `items` array; no `subsections` needed.
- **Saving progress:** update `current` on each item as you collect things.
  Everything else stays the same.
- **Misc section:** both games leave room for a `misc` section. Add items there
  as you discover things that don't fit elsewhere.
