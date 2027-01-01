# Survival Model

Status tags are explained in `README.md`.

## Vision

- **[Decided]** **Air** kills you if you are in the wrong place or state for too long. Without a source of air you die very quickly, and getting one is always the top priority. Airless areas are plentiful and are a major exploration hurdle, with several ways to overcome it.
- **[Decided]** **Water** is a regular pressure that forces you to gather supplies and move quickly. Few places have drinking water, and scavenged supplies run out.
- **[Decided]** **Food** is long term. It drains slowly, restores in large amounts, has finite sources and very few renewable ones. Running out is rare and mostly forces loops to end eventually.
- **[Decided]** Needs are never solved everywhere without a cost (for example keeping a recycler nearby). You should always weigh the slow tax on resources against progress toward goals.
- **[Decided]** The needs feel different because their items, sources and refill methods differ. No lasting buffs from food or high resources.
- **[Decided]** Needs only keep you alive for now. If health is added later, full health might give a mild bonus to all actions.

## Time and drain

- **[Decided]** **No time passes while idle**, so nothing drains. Time passes only while an action or a Wait runs.
- **[Decided]** Drain and generation can be changed by machines, flags (a fire, an opening to space), and how much is using the resource. Areas differ in both.
- **[Decided]** A tooltip explains the math behind the current rate.
- **[Decided]** Maximums can grow through in-loop upgrades (better suits, more carrying capacity, Glitch upgrades).
- **[Proposed]** Each rate is a list of labelled parts (breathing, fire, recycler). The engine adds them up and the tooltip lists them, so a new source is data.

## Air

### Two layers
- **[Decided]** **Room air** is a quantity with generation and drain. **Personal air** is a small stockpile (holding your breath), about a minute at base.
- **[Decided]** Personal air always drains, and room air resupplies it. (This replaces "room air is used first".) When both are empty, the player dies.
- **[Decided]** Personal air refills automatically from room air. A suit only raises the personal maximum.
- **[Decided]** Air tanks partly refill personal air. They may be among very few air items, so item-type caps make stockpiling hard.

### Zones
- **[Decided]** Air belongs to **air zones**, separate from locations. Narratively linked rooms usually share one. Longer pathways and some special rooms (holes, airlocks) do not.
- **[Decided]** A breach rapidly empties a room. A room open to space always has 0 air. Repair actions flip a flag that reduces or removes the drain.

### Recyclers
- **[Decided]** Recyclers can be damaged, become more power hungry, be upgraded or be boosted by Glitch. They probably cap how many items can wait in them.
- **[Decided]** An air recycler makes well more than the player breathes. A water recycler may make less than survival needs but helps a lot.
- **[Open]** Refill numbers. Shared behaviour belongs to the Large Objects and Systems conversation.

## Water, food and replenishing

- **[Decided]** Water and food tie to the inventory, not to rooms. Jugs and bottles can be filled where there is a source, and you can drink at a tap.
- **[Decided]** There may be items that stop a drain for a time.
- **[Decided]** Items that fill a need are used automatically. See `inventory-and-items.md`.
- **[Decided]** **Design rule:** no item refills more than the maximum minus the warning threshold (75 for water today), so it can always be used before the warning. No supporting code is needed.
- **[Decided]** The "time to running out" tooltip is available on any resource and includes items that will be used automatically (30 seconds of water plus 5 minutes of bottles shows 5:30).

## Hidden resources

- **[Decided]** Needs start hidden. A hidden need **does not drain**. Other future resources are decided case by case.
- **[Decided]** Needs are revealed at the same point in **every loop**, and their drain starts then. (This replaces the earlier rule that a reveal carried over to later loops.)

| Need | Revealed |
|---|---|
| Air | A few seconds after the loop starts (**[PLACEHOLDER]**) |
| Water | On entering the control room, by any route |
| Food | When the walk out of the tutorial area begins |

- **[Decided]** Room air belongs to the room, so it drains from the start even while the air bars are hidden. A hidden personal air bar does not drain.
- **[Proposed]** Reveals are stored in run state.
- **[Decided]** Some extra food is given before the long walk, so the player sees food going down and feels familiarity speed up a long action.

## Opening: fire and air

- **[Decided]** The fire is away from the pathways. It is a danger to air, not health, and makes room air drain much faster.
- **[Decided]** In loop 1 the player should ideally drop through the hatch with very little air, possibly below the warning, then watch it refill.
- **[Decided]** The control room is sealed off and has a working recycler that outpaces the drain.
- **[Decided]** From the control room the player can see the fire room's air, so it is visible when it is exhausted and when it returns.
- **[Decided]** Venting the fire room removes its oxygen and puts out the fire. Closing the vents lets it recirculate and refill gradually.
- **[Decided]** Restarting the fire room's recycler is an action at the control room terminal.
- **[Proposed]** The fire room refills only once the vents are closed and the recycler is restarted.
- **[Decided]** The player is warned enough that breaking down the door looks like a bad idea (see `first-playable-content.md`).

## Warnings

- **[Decided]** **One** warning level per need. At the threshold the game auto-pauses through `dangerPause`, logs a message and the bar gets more aggressive.
- **[Decided]** The air warning triggers on **personal** air.
- **[Decided]** The auto-pause applies only to resources, with **one** off switch for all of them (on by default). Story dangers cannot be bypassed.
- **[Proposed]** A need warns once per drop, and can warn again after rising above its threshold.
- **[Decided]** The tutorial gives extra air caution through log lines and the air bar appearing.

## What the player sees

Full bar design is in `ui-design.md`.

- **[Decided]** Every resource the player is aware of at the current location: room air and power with generation and drain, vehicles and systems there, and personal resources with their current drain or refill.
- **[Decided]** Personal bars show name, current value and maximum. Area bars show the current value, with the rest on hover.
- **[Decided]** The empty part of a bar is black while refills are available and red when there are none.
- **[Decided]** At the warning threshold the visuals get more aggressive, together with the pause.

## Death

- **[Decided]** A need at zero ends the loop instantly, through `killPlayer`. Ending a loop by hand is treated the same way.
- **[Decided]** Causes live in one shared list with id, message and priority. The lowest number wins a tie.
- **[Decided]** Running out of air needs its own cause (**[Proposed]** id `suffocation`).
- **[Decided]** Messages are short, possibly with a hint about avoiding that death, based on cause and location.

## Data and current numbers

- **[Proposed]** Each need is a data entry: id, name, maximum, drain rate, warning threshold and text, death cause, whether it starts hidden.
- **[Proposed]** Actions and items declare what they restore.
- **[PLACEHOLDER]** Water max 100, drain 1 per second. Food max 200. Warning at 25. Food drain is 0 until the walk and food sources exist.

## Later resources

- **[Decided]** **Power** will be a core system: amounts per area, generation (power plants, solar), systems that are on or off with power costs, moving power, batteries, powering systems from batteries, charging vehicles and pulling charge back out. It gets its own conversation.
- **[Decided]** **Temperature** is likely, with effects in very hot or cold areas. Some resources appear only in certain places.
- **[Decided]** **Mental resources**, gained and spent through meditation on a spiritual or cognitive plane, are on the long-term roadmap.
- **[Open]** Whether health exists. (Glitch has a bar counting nanite points; see `ui-design.md`.)
