# MICA AND WIKI — Game Design Document

Updated 2026-10-29 (Europe/Vilnius). The confirmed redesign below is the current design direction, not a description of shipped mechanics. The implementation boundary at the end distinguishes the playable first chapter from the remaining design work.

## Evolve the existing game — confirmed implementation constraint

Keep the existing universe, artwork, character, terrain presentation, movement,
exploration, controls and recognizable game client. The resource, cultivation,
logistics and restoration redesign must evolve those systems. Do not replace
them with a newly built map, character, interface or separate playable prototype.
Use one main game and ship accepted changes to main. Earlier worlds remain
preserved.

## Current redesign — confirmed decisions, 2026-10-23

### Player promise and core activity
Start empty-handed on the surface and build a settlement capable of restoring a dormant machine deep underground. Most player time should go into exploration, designing production sites, and building transport and support infrastructure. Manual gathering bootstraps development and remains a fallback; it is not the primary late-game activity.

### Exactly four economic resources

| Resource | Main location | Intended role | Visual direction |
|---|---|---|---|
| Mycelium | Surface | Baskets, bindings, cultivation beds and flexible components | Pale woven fibres and branching growth |
| Stone | Mainly surface; also present underground | Foundations, workshops, chamber walls and protective casings | Heavy blocks and slabs |
| Metal | Underground, accessible before deep crystal | Picks, lifts, collection machinery and structural equipment | Frames, gears, rails and cables |
| Living crystal | Deep underground | Advanced devices and restoration of the machine | Distinct branching crystalline forms |

The player accepted this four-resource direction. Metal is the economic resource; ore deposits can be its natural source without introducing a fifth refined-metal currency. Starter colony/specimen mechanics remain unresolved: do not silently add a fifth economic resource or an inventory micromanagement system.

Surface mycelium/stone bootstrap the settlement. Descending for metal enables underground infrastructure, followed by deep crystal cultivation. Surface ore/crystal deposits and surface buildings that generate these materials without underground dependencies conflict with this direction and need redesign in the new model. Exact depth thresholds, scarcity, recipes and geological distribution remain unbalanced. This does not authorize rewriting previously explored legacy terrain or stripping earned stockpiles.

### Living-crystal cultivation
- Darkness is required for production.
- Cultivation requires deep underground chambers, not just an opaque box on the surface.
- Players also manage temperature: separate growing spaces from hot machinery and build cooling infrastructure.
- Environmental management remains relevant during operation; the exact degree of automation and intervention is undecided.
- Colonies can die when conditions are unsuitable. Backup chambers and recovery matter.
- Any light exposure causes colony damage, making sealed handling essential. Damage rates and lethal exposure duration remain to be designed; this decision does not imply instant death.
- Renewable wild colonies underground supply starter specimens, allowing recovery even after all cultivated colonies are lost. Regeneration timing and specimen collection/transport rules remain open.
- Dangerous heat is communicated primarily through visible changes and sound cues. Inspecting a chamber reveals its exact temperature. Specific cues and accessible alternatives remain to be designed.
- Thermal thresholds, heating/cooling behavior, damage accumulation and recovery rates are not specified yet.

### Machine restoration and completion
Restoring the dormant underground machine is the world-completion objective. The settlement supplies its restoration. Discoveries progressively reveal the machine's purpose, with its main effect reserved for the ending.

The earlier alternative of intermediate repairs primarily activating useful lifts, pumps and passages was not selected; nor was landscape restoration selected as the main repair payoff. The machine’s purpose and final story delivery remain open. The approved playable completion is now three physical repairs followed by safe activation; the recipes are provisional. Completing all legacy upgrade tracks is not the intended new-model victory condition.

### Retained requirements
No wood or tree cutting. Each purchased equipment or building tier needs a distinct physical visual identity.

No world is ever lost (Watch, 2026-10-26): leaving a world never loses or destroys anything, the world left behind stays saved as it was, and the player can always return to any world from Settings → Worlds, older copies kept on the device included (0.193.0). Every new world starts empty-handed; only knowledge and records carry over. Embark is gone since 0.197.0 (online only, below): a won solo world stays won and playable. Every purchase and upgrade needs a physical identity. Building functions and outputs must be visually understandable. Avoid filler, forced waiting and maintenance click taxes; forty meaningful hours is a future content goal, not a reason to stretch prices or timers. AUTO remains a fair development tool subject to human rules and information. Preserve all existing worlds and earned progress; multiplayer hardening remains deferred.

### The old economy is frozen as legacy — confirmed, 2026-11-02
Old solo worlds and every shared world keep the old economy (refineries, Abundance, AUTO). It stays fully loadable and playable, with every earned building, tool and record kept, and it still gets fixes for bugs, saves and safety. New features, content and rules target only the crystal economy; nothing new is built for the old one. Bringing the crystal chapter to shared worlds is now planned as new crystal rooms (below); existing shared worlds stay on the old economy. Freezing deletes nothing: no world, building or progress is removed or migrated away (Watch chose this over keeping both alive or moving shared worlds to crystal now).

### Online only — confirmed, 2026-11-05
Every new game is played online, in one public crystal world, so there is one game to keep up to date instead of a solo game and a shared one drifting apart (Watch). Watch's answers, chosen on decision cards; the plan with its releases is kept outside the repo:

- **Old worlds change nothing.** Old solo worlds, old shared worlds and the old economy stay exactly as they are (no pitch-dark rule for them either).
- **One big public world.** New players land in the crystal shared world the bots play in, with everyone. Crystal stays fully shared there, strangers included.
- **Solo worlds already on a device stay playable**, from Settings → Worlds, as they are; no new solo world is made any more (no new-world button). Solo is frozen like the old economy: kept, fixed, never grown.
- **Embark goes; the world stays won.** A solo world that is finished stays playable and won; nothing in it starts another world.
- **Public Play (Watch, 2026-12-26, supersedes invite-only).** A new player opens the game and chooses Play, then enters the existing public crystal world without an account or invitation. Private worlds and moderator copies retain their access rules. Existing worlds, progress and keys stay unchanged. A new public arrival takes one of the existing 100 lifetime character places; the room limits new admissions per visitor per day and reports full or unavailable explicitly.
- **Offline pauses.** With the connection lost the game pauses until the room answers (0.196.0), instead of playing on to be checked later.
- **After the machine wakes you stay** in the world, keep your character, teleport between shelters and help others, until the next chapter ships. No Embark in the public world.
- New players are not sent online until the public world's room agrees with the game on a live playtest (no refused acts, no drift): met on 0.196.0 (three clean live sessions of four; the one bad session followed a crashed run of the same character and is still being looked into).

### Bot players and crystal shared worlds — confirmed, 2026-11-05

Watch plays mostly alone, so multiplayer gets little use. Three AI bot players will keep Watch company in shared worlds. Being built since 0.206.0, where the room learned to mark a character as a bot. Since 0.207.0 a bot can play: `scripts/bots/` runs three of them in Node through the game's own room session (`src/game/room-session.js`, split from the page) and AUTO, on GitHub Actions (`bots.yml`). Since 0.209.0 a crystal world starts them itself when a person comes in and none of its bots is awake (`server/src/bots.js`); they leave asleep two minutes after the last person goes. Since 0.210.0 a bot says one of a fixed list of lines (never words of its own) when something happens in its story, or hello when a person comes near; the line shows in the message log of whoever is within 24 m on its layer. Since 0.211.0 each bot has a character (explorer, builder, helper): about once a minute, when a person is awake within 80 m on its layer, Workers AI (or, without it, the character's own odds) picks between its own story and going to keep that person company for a while. Phase 5's invites were dropped (Watch, 2026-11-08): everyone plays in the one public world, so there is nowhere to invite you to.

- Bots are company first: the world feels lived in and bots invite you to play. Bugs they find are a side effect.
- They play the crystal game in a new crystal shared world. Existing shared worlds keep the old economy.
- They play only while a person (Watch or anyone invited) is in the world, and sleep when it is empty.
- They run as a separate program on GitHub Actions that joins like any player (a slim Node player with the game's own rules and wire, no browser: Watch chose, 2026-11-08), started by the room when a person joins. Every act goes through the same rules and anti-cheat as a person's; bots get no exceptions.
- The game's own brain plays every step; Cloudflare Workers AI picks each bot's next goal now and then, within the free daily allowance. Bots never show text the model wrote, only fixed phrases in English and Lithuanian.
- They are clearly marked as bots (a tag by the name, and in Players). The mark is the room's, set by the moderator, so no player can claim it (0.206.0).
- Each works on its own story and sometimes helps someone nearby.
- They invite you with a line in the message log when you open the game, at most once a day, one tap to join.

Release 1 shipped in 0.194.0: Watch can make a crystal shared world, and each player in it plays their own crystal chapter, checked by the room like every other act. Every heart hides at the same hiding place (it comes from the world's seed), and each player finds their own machine underground. What players share comes in the next releases.

Release 2 began in 0.198.0 with the machines side by side: each player's machine lies buried at their seat in one row in the deep (layer 2) under spawn, a machine every three tiles, so everyone repairs theirs next to everyone else's. Your seat is your colour's number in the room, given once and never reused; nobody can build on a seat. A player who had been down to layer 2 before keeps the machine they found in a tunnel. Since 0.199.0 everyone sees everyone else's crystal buildings, as they stand and look, and nobody builds on another's. Since 0.200.0 anyone can tend anyone's chamber (paying for it) or take the crystal grown in anyone's chamber or vault; the owner's game does it to their own building and both are told who did what. Since 0.201.0 anyone can move anyone's chamber, cooler or vault too, the same way. Since 0.202.0, as Watch chose (2026-11-07), anyone's light, placed or carried (lantern, flare), hurts anyone's carried crystal, heart and wild colonies nearby, as your own does; a carrier keeps what's in it safe, and built chambers stay safe. Since 0.203.0 heart shelters are shared too: your heart rests and mends in anyone's shelter (by its spot in your own world, and you can lift it from there even if the shelter is moved), anyone's carrier bench lines your carrier, and once your machine is awake every player's heart shelter is a teleport stop for you. That finishes what players share; next come the bots.

In a crystal shared world every player, bot or person, has their own machine and stolen heart. The machines stand side by side in the deep under spawn and every heart hides in the same direction, so the trips are shared. Any heart shelter or camp cools anyone's carrier. Crystal is fully shared: anyone can tend, harvest or move anyone's crystal, and anyone's light hurts all of it. Once your machine is awake, every heart shelter in the world is a teleport stop for you.

### No phones or laptops in the world — confirmed, 2026-10-24
Characters no longer carry a phone or laptop, in any world. A device in hand
and a "battery low" warning made players think of their real device (Watch).
Charging stays, because players enjoy it: in older worlds Mica carries a
lantern, and the old device battery is that lantern's charge, with the same
drain in the dark and the same recharging by floating solar panels and water
wheels. Text may still adapt to the player's real controls
(`{phone:…|laptop:…}`).

### Ore flares — confirmed, 2026-10-26
Light you make underground and carry, not torches, that lights the way for a
while and then has to be made again (Watch, chosen on decision cards). A
flare is a metal stick of ore dust, made from metal and lit in one tap, held
only in Mica's hand (never set down), burning out after about two minutes of
play. Both carried lights work on every layer; the lantern lights a small
pool and a flare lights much
further for a while. Underground, light is what uncovers the rock and puts it
on the map (about 8 tiles for a flare, the lantern's usual reach, only the
tiles beside you with no light in a crystal world). In a crystal world a
flare's light cracks crystal like the lantern's, and it can be put out early,
the rest spent. Every world gets flares: single-player worlds first; the
shared world later, when Watch says, once the room checks them. Price and
burn time are playtest values.

### The sun clock — confirmed, 2026-10-26
Players need to know where in the day they are, above all in early morning,
when it already looks light but a solar panel isn't charging yet (Watch).
The Settings gear itself is the clock, so it takes no new space: a ring round
it, gold while the sun works and blue the rest, with the sun or moon riding
it, shown always in every world. In a crystal world the gold is the sun that
cracks crystal and the heart. Beside a solar panel a countdown in world status
says how long till it charges, or how long it has left. The version remains
in its own fixed slot under Settings (updated by Watch, 2026-10-28). It's sky, not a
device in anyone's hand. Layout: `docs/ui.md`.

### Physical light and exploration — confirmed, 2026-10-28
Lighting follows connected spaces, inspired by Minecraft's small, predictable
rules. Rock blocks transmission; open corridors carry weakening light around
corners. A ladder is not a light source. An open hole connects adjacent layers:
light below depends on real sources above or below, never a fixed per-hole glow.
A continuous, clear shaft to the surface carries direct skylight to every depth;
light spreading sideways or crossing a connection after leaving that direct
column weakens. Depth alone does not protect exposed wild colonies or unprotected cargo.

Any nonzero physical light damages living crystal. Fainter light damages more
slowly than stronger light. Facilities automatically protect their contents from light, including during
planting, tending and transfers; the surrounding passage remains illuminated. A sealed carrier protects both
ordinary crystal and the stolen heart from light; it does not defeat heat.
Cooling remains an independent infrastructure system. Injury/tending, recovery,
renewable wild colonies, machine restoration and permanent completion remain.

Exploration requires Mica, not just light (Watch). Placed lights keep working
when he leaves, including across openings, but never remotely reveal terrain or
new layers. Remembered exploration and the small visibility aid around unlit
Mica are distinct from physical light; neither is a source or crystal exposure.
Rendering applies this light to each projected terrain face and whole standing
object at its physical location. Contact shadows are decorative soft grounding,
not directional cast shadows; they never alter physical light or crystal damage.
Brightness/zoom and rendering cannot change the simulation or reveal unknown
terrain. The lantern switch conserves battery when off.

Implementation: `src/core/illumination.js` is the authoritative sky/artificial
field for rendering, exposure and inspection. Direct sky access is cached
independently of the sun clock. Levels are bounded to 0–15; artificial light
loses one level per cardinal step or open layer connection. Provisional full
source strengths are 4 for a lantern, 9 for a flare/lamp and 6 for a glowcap.
The existing sun threshold 0.3 remains: effective sunlight scales from zero
there to full at noon. At full level 15, exposed crystal loses 9 condition
points per active second; other strengths scale proportionally. Immediate
handling exposure scales too. Source ranges and rates are playtest tuning.
The renderer lifts low levels for readable flat art without altering exposure.

Derived chunk fields record geometry dependencies. Digging/opening/covering a
source invalidates only dependent fields; the next query reconstructs them
from surviving sources, handling both increases and decreases. Carried light
has a bounded independent field keyed by source tile and quantized charge.
Unchanged ticks, frames, sun phases and distant edits do not repropagate.
Caches are bounded, never saved; every existing world's terrain, edits,
equipment and completion stay intact, and save format identifiers stay frozen.

### Mica and Wiki — confirmed, 2026-10-24
The game is called **Mica and Wiki** (Lithuanian "Mica ir Wiki"; Wiki keeps its
name in both languages). Wiki is a small mycelium sprite riding on Mica's hood.
The forest's mycelium connects everything and remembers it, so Wiki is the
game's wiki in person: it looks at what the player points at and says one short
line about things worth knowing, once each. Its memory is knowledge, so it
carries over to new worlds. Wiki gives off no light and shuts its cap near
living crystal. It is a rigged 3D model made like Mica's. Confirmed 2026-10-27:
Mica and Wiki have no click, tap, hover, long-press or drag targets. Every
pointer gesture reaches the world beneath them. World long presses still ask
Wiki about the terrain or structure there; automatic comments remain. Wiki
never delays or replaces a player action. Open: Wiki's voice and how much more of the story it
tells, whether friends' Mica carry their own Wiki, and whether the repository
is renamed (save keys never are).

### Physical interactions — confirmed, 2026-10-28
Mica first walks beside a world object, faces it, then performs the action.
One selection queues the approach and action. New movement or another order
cancels the pending action; changing worlds/layers or an unreachable approach
never completes it remotely. No teleporting to a ladder before approaching it.

The canonical contact predicate is `src/core/interaction.js`: Mica stands on
walkable floor on the same layer, in the object's tile or its cardinal neighbor,
within the contact bound. Diagonal proximity and reaching across another tile
never count. Routes prefer observed neighboring floor, with ordinary collision,
fog and water rules. Existing saves inside a walkable object's footprint stay
usable; new approaches prefer a side rather than walking through the object.

| Action family | Physical rule |
| --- | --- |
| Gather, dig, find, wild starter, Trail | Approach each target before one paced hand action; rock is worked from open floor. |
| Manual building collection | Approach and empty one selected building; no area-wide manual collection. |
| Build or relocate | Visit the destination before spending/building; relocation starts from the original building's locally opened card. Completion returns to play with cards closed. |
| Shutters, shades, planting, tending, storing, reinforcement | Stand beside the particular object before changing it. |
| Heart pickup/rest, machine repair and activation | Visit the hiding place, shelter or machine first. |
| Ladder, cave or shaft passage | Approach the selected way, then change layers; a distant selection queues both. |
| Personal gear crafting/equipping, carried lantern/flare | Available wherever Mica stands; these operate on what he carries. New-world upgrades are personal tool crafting. |
| Production, depot hauling, conduits, cooling, support and light fields | Infrastructure keeps working independently of Mica; its operating area is not personal interaction reach. |
| Lantern recharging | Mica must be beside the charger; the device still obeys daylight. |
| Inspection, planning, menus and world records | Read-only interface actions need no travel. A building's action card opens on arrival; world inspection reveals no unexplored information. |

Legacy progression purchases remain their existing inventory/progression actions;
this change does not remove earned upgrades, reset worlds, or turn infrastructure
service radii into player reach. Shared collection includes optional target
coordinates only when the room advertises support; older rooms accept the legacy record only when exactly one legacy-range
building would be collected and it is physically contacted. Ambiguous groups
wait for the updated service rather than collecting remotely or disagreeing. Multiplayer hardening remains
separately deferred; this is the shared gameplay contact rule, not a new anti-cheat claim.

### Recommendations awaiting confirmation
These are design recommendations, not approved rules:
- Clear warning signs and enough time to respond before a colony dies.
- A recoverable path after losing all cultivated colonies, so the world cannot become unwinnable.
- Simulated darkness that does not require an unreadably dark screen.
- Infrastructure that solves recurring problems without constant switch toggling.

### Latest confirmed choices, 2026-10-23
1. Light: any exposure damages colonies; sealed handling is essential.
2. Total-colony-loss recovery: find renewable wild colonies underground and collect starter specimens.
3. Heat warnings: visual and sound cues first; inspect a chamber for exact temperature.

### Crystal handling and repair — confirmed decisions, 2026-10-23
- First starter: players carefully carry a specimen with a short exposure budget before sealed transport is built. A protective carrier is not a prerequisite for the first specimen. Physical light and protection follow the confirmed lighting rules above; exposure and thermal tuning remain provisional.
- All crystal stays sensitive, including harvested construction material. Protected storage and transport are required; harvested crystal must not be treated as a stable, globally available inventory balance that bypasses exposure.
- A surviving damaged colony needs a physical repair/tending action before it can heal. Safe conditions alone do not automatically initiate recovery. Repair equipment/materials, healing duration and possible automation remain open.
- Dead colonies still require replacement starters from renewable wild colonies. Tending a surviving colony is distinct from reviving a dead one.

### Implications to resolve — not additional approved mechanics
- Plan a feasible early collection route within the specimen's exposure budget; later sealed infrastructure should remove repeated hazardous hand-carrying. Exact route guarantees and infrastructure behavior need design.
- Define protection at every material handoff: harvesting, storage, transport, delivery and installation in the final machine. Installed crystal has a confirmed continuing cooling/darkness requirement; its delivery and installation procedures remain open.
- Physical light is shared by carried sources, exposure and inspection; the player's visibility assistance is separate. Seeing the game does not itself expose crystal.
- Damaged harvested crystal has a confirmed lower-effectiveness construction use. Exact quality handling, possible repair/reseeding and eligible uses remain open. Colony healing rules do not automatically apply to harvested material.
- Define physical tending as a meaningful action with observable results; avoid assuming a recurring click quota or abstract repair payment.

### Crystal condition and installed operation — confirmed decisions, 2026-10-23
- Exposed carried crystal communicates damage through visible cracks and sound cues. Superseded 2026-11-01 (Watch: "all kind of bars suck… timers that tick down"): no meters or bars; what Mica carries shows a countdown clock read from the rules ("Cracks in 0:42", "Crystal crumbles in 0:20"), recomputed as Mica moves.
- Harvested crystal damaged by light or heat loses effectiveness but remains usable for less demanding construction. Changed 2026-11-01 for crystal Mica carries (Watch chose "Quality falls to 0, then all is lost"): carried quality keeps falling past the old 10% floor, and at 0% the whole carried load crumbles and is gone, with a clock counting down to it. Stored crystal follows the same rule (Watch, 2026-11-01, "Yes, same rule as carried"): a chamber or vault left over 22 °C cracks its store to 0%, then the whole store crumbles, with a clock over the building. Exact quality requirements, degradation limits and eligible construction uses remain open.
- Installed crystal in equipment and the underground machine still needs ongoing cooling and darkness supplied by settlement infrastructure. Installation does not permanently stabilize crystal or end the protection requirement.

### A flat lantern underground — confirmed, 2026-11-01
- Watch chose "Pitch dark: walk, but can't mine": in a crystal world, a lantern whose battery runs flat underground goes out (a burning flare still lights). Where no other light reaches Mica, Gather does nothing and says why; walking and climbing still work, so nobody is trapped. Older and shared worlds keep the dim 40% light for now.

### Consequences requiring further design
- Represent crystal condition within the existing four-resource economy; quality is not permission to add a fifth resource. Storage, selection and delivery rules must preserve condition without burdensome per-piece micromanagement.
- Specify how construction selects suitable crystal, how degraded material is used, and whether installed quality affects capability or efficiency. No recipe thresholds or numerical penalties are agreed yet.
- Explain environmental dependency visibly at the consuming structure. Design infrastructure that can support reliable operation; ongoing requirements do not themselves imply manual maintenance clicks or unavoidable periodic failures.
- Define failure and recovery of installed crystal, particularly in the final machine, without conflating material degradation with death of a cultivated colony. After activation, completion remains an earned record even if later environmental failure damages the installed material.

### Story arc: bring the heart home — confirmed, 2026-10-25
The new-world game ended too quickly (a bot wins in 6–9 minutes, a person in
perhaps 30–60), and all of it happened near spawn. The arc spans three places,
with something to do on the surface and underground: **home** (surface near
spawn, the settlement), **the hiding place** (where the last teleport landed, far off on the
surface, visible on the world map from the start, suggested 2–3 km out) and **the deep**
(the buried machine underground near spawn).

**The machine is a teleporter** (Watch, 2026-10-25). Its heart, a fragile
living-crystal core, was stolen: the thief teleported it from the deep at spawn to
a hiding place far off on the surface. That was the last teleport, because without
its heart the machine switched off, and with it all teleportation. The heart cannot
be grown; it must be carried home, and because light and heat damage it, the
journey is the danger. Waking the machine brings teleportation back. Chapters:
settle at home; find the machine and make the first repair, whose clue marks the
hiding place; travel to the hiding place and build a camp there; plan and build
a dark, cool route home (night travel, cool waystations or a sealed track);
install the lens with the remaining repairs and activate. The ending is visible
in the world and on the map, not only a toast.

Length comes from new places, problems and buildings, never from longer prices
or timers. Each repair needs something different from a different place. The hiding
place appears only on land nobody has generated yet, or as saved edits, so no
played world changes where someone has been. Distances, recipes and how the lens
degrades in transit are provisional playtest values. Whether the shared world
gets this arc is undecided.

### The trip home — confirmed, 2026-11-01
The bot spent about 44 of a fresh world's 52 minutes walking to the hiding place
and back with nothing to decide, because the sealed carrier blocked all light and
the surface is cooler than the 22 °C heat line (Watch chose each answer on
decision cards):

1. **The sun heats the carrier.** It still blocks light, but in sun it warms,
   and warmth past a line cracks the heart. Shade, night, the underground and
   shelters cool it. (Shipped 0.183.0.)
2. **Find shade, fill gaps with shelters.** Water, a riverbank and a cave mouth
   are full shade; a forest lets half the sun through. Only land that
   already exists decides, so no played world changes. (Shipped 0.183.0.)
3. **The walk out is for scouting** the shade and building shelters ahead; the
   hiding place stays about 2.5 km away.
4. **A camp at the hiding place:** a heart shelter and a carrier bench that lines
   the carrier with mycelium, so it warms more slowly. The lining shows on the
   carrier; no new resource.
5. **A heart cracked right through** returns whole to the hiding place, as
   before; shelters, lining and mapped shade stay. Warnings come first.
6. **The reward:** once the machine wakes, every heart shelter you built is a
   teleport stop to and from the machine. A shelter's card teleports you to the
   machine; at the machine you tap a shelter on the world map (Watch chose
   this over a list on the machine's card, 2026-11-01). Mica goes with everything she carries, as she is: a teleport
   is a doorway, not a rest. Worlds won before 0.185.0 get it too.
7. **What next:** the woken machine shows where the thief went, a new far place:
   about 5 km from home on the surface, on the side away from the hiding place,
   marked on the map (`thiefTrail`). That chapter is designed separately.

Built in three releases: carrier heat and shade; the camp and lining; shelter
teleports and the thief's clue. Warming rates are playtest values in
`src/core/cultivation-heart.js`. The camp and lining shipped in 0.184.0
(live as 0.184.1), teleports and the clue in 0.185.0, choosing a stop on the map in 0.185.1
(`src/core/cultivation-travel.js`).

### One set of rules for light and heat — confirmed, 2026-11-01
Watch asked for a world built from a few understandable rules that combine
(direction and audit: project files, `world-rules/`). Decisions from the
first audit of light, heat, the carrier and shelters:

1. **Same carrier, same rule.** The carrier, not the heart, holds the sun's
   warmth, and it warms while it holds anything: the heart, a starter or
   crystal. Its temperature is its surroundings plus that warmth, and above
   22 °C whatever it holds cracks at the same 0.8 % a second per degree as a
   chamber, a colony or the machine (`CRACK_ABOVE`, `heatDamage`).
2. **Shade is real shade.** A forest canopy lets about half the sky's light
   through and a cave mouth none, in the light field itself
   (`skyThrough` in `src/core/illumination.js`), so it also slows the cracking
   of exposed crystal. Water and riverbanks don't darken anything; they cool
   the carrier, as water.
3. **A shelter feels its spot.** It takes its surroundings' temperature like
   every building: cool, it mends a resting heart; over 22 °C it cracks it.


### Other design questions still open
- Who stole the heart and why, and what waits where the thief went?
- How do players discover its parts and reveal its purpose while retaining agency?
- Which temperature conditions and machinery interactions create interesting layouts?
- How do placement and cooling communicate safe conditions clearly now that facilities automatically protect their contents?
- How long can the first carried specimen tolerate exposure, and how does the player judge and plan a safe route?
- What light sources cause damage, how quickly does it accumulate, and what physical tending enables surviving-colony healing?
- How do wild colonies regenerate, and how do players locate a recovery source without hidden-information shortcuts?
- Which visual and sound cues distinguish safe, stressed and critically endangered colonies, including for players who cannot hear the cues?
- How do material transport and collection work between layers?
- What does each physical equipment/support upgrade let players do?
- What happens in a completed world and what knowledge/records motivate the next?

### Implementation boundary — 0.135.0
The first cultivation chapter is integrated into the existing client, artwork,
character, endless terrain, movement, generated cave connections, music and sheets.
New solo worlds use the four-resource geography and physical progression. Earlier
worlds preserve their terrain, possessions and completion path; they are archived
rather than converted or erased. The normal game has no separate prototype entry.

Implemented: cooling/dark growing chambers, renewable observed wild colonies,
short-lived exposed starters, lightproof carriers, condition-sensitive crystal,
protected storage and sealed chamber-to-vault transfer, physical tending,
degraded-crystal storage reinforcement, and three visible machine-section repairs followed by safe activation.
Installed crystal still needs cooling/darkness. Recipes, 22°C growth limit,
12°C local cooling, rates and tolerance thresholds are provisional playtest values.
The heart (0.151.0): the hiding place, the carried heart that sunlight, lanterns and heat crack, heart shelters, and the second section seating the heart. Each repair reveals its own clue. Activating all three restored sections with viable crystal, cooling completes the playable world. The user approved this restoration/activation win on 2026-10-23; it does not decide the final story reveal or machine purpose. Completion remains a permanent record if infrastructure later fails. Earlier first-section repairs count toward the three stages.

Existing global refinery/Overclock/Abundance purchases are absent from new-world
progression but remain preserved in old worlds. The existing basket/pick/footwear
chains have distinct inventory artwork at every purchased tier. Generated
whole-character raster poses now cover the current stone-tool win route; later
equipment-specific body variations remain to be expanded. Cultivation
facilities and all five machine repair/activation states also have dedicated
slate-and-steel sprites. AUTO
plays crystal worlds with its own brain (`src/core/crystal-brain.js`, 0.195.0),
following the same rules and seeing only what a player has seen; no
final-game duration is claimed. Fresh-world manual-strategy playtests reach activation in minutes of game time; this is an early playable chapter, far below the eventual meaningful-content goal. Transfers are currently direct sealed links
of bounded reach/throughput, not a finished multi-layer transport network.

Environment work runs at 250ms deadlines using derived local spatial indexes;
rendering is independent. The full simulation still has tick-based scheduling,
so seconds-per-full-world performance is unproven and remains an explicit goal.


## Placing and moving buildings — confirmed 2026-10-26
Watch, on decision cards, learning from Clash of Clans, Stardew, Factorio
and Islanders: Place closes the Build sheet and the building stands on the
map as a ghost with a placement card at the bottom; the player picks any
fitting tile in view (Mica walks there and builds); every building can be
moved for free from its card, keeping what it holds; what a building reaches
shows as a soft area with badges on the buildings it helps, only for the one
in focus, never as lines or dashed boxes. In a shared world you move only
your own buildings, and the room checks each move with the same rules
(v0.169.0). Layout: docs/ui.md, Placing a building.

## Visual quality and animation direction

The owner wants the polish of high-quality shipped games while preserving this
universe and the orange wanderer. Generated raster artwork is welcome; SVG is
not a quality goal. Quality means the whole moving scene holds together, rather
than detailed individual pictures alone.

Useful design references are Ori's readable silhouette and separation from the
background, Hades' clear anticipation/contact/recovery and restrained impact
hierarchy, and Factorio's visually legible production and physical flow. These
are principles to adapt to this game's camera and quiet exploration, not a
request to copy their assets or add their engine complexity. These game references are design direction, not a claim of a completed
comparative study. Reviewed engine references:
[Godot AnimationTree](https://github.com/godotengine/godot-docs/blob/master/tutorials/animation/animation_tree.rst)
and [2D sprite animation](https://github.com/godotengine/godot-docs/blob/master/tutorials/2d/2d_sprite_animation.rst).
The applicable principles are separate animation assets from the transition
controller, use one-shot actions that return to locomotion, synchronize phase
across related clips, and use discrete/carry transitions for frame-by-frame
sprites instead of dissolving complete figures. These principles do not
require adopting Godot or adding a general-purpose animation graph now.

Production rules:
- Gameplay owns position, inventory, actions, visibility and environmental
  conditions. Presentation consumes those facts; animation never delays or
  grants an action. Headless simulations do not create presentation actors.
- Each actor owns a real-time visual clock and distance-based locomotion phase.
  Simulation acceleration, repeated render passes and device FPS must not
  change cadence for the same movement. Stop and boat poses plant the feet.
- Poses have consistent body proportions, sole registration, grip and facing.
  Action anticipation, contact and recovery use one shared duration definition.
  Complete painted silhouettes use authored keys, not ghosting crossfades.
- Resources and structures must read at normal gameplay scale. Material shapes,
  output locations and moving machinery explain function before decorative
  detail. Equipment shown must be earned; environmental cues must remain fair.
- Review in the real client: small/large scale, both facings, movement, stopping,
  work, carrying, boat, occlusion, bright terrain and dark caves. Review motion
  at 30/60/144 FPS. Keep startup size bounded and reuse cached raster assets;
  no per-frame asset decoding or work proportional to the whole explored world.

Implemented: complete generated key poses, registered soles, distance-based
strides, a presentation clock, blocked/boat foot planting, discontinuity resets,
eight distinct drawings for each of the eight walk/work contexts, full authored
work recovery and two construction taps. This is an incremental foundation,
not a claim that the graphics now equal AAA games.

Next production work, in order:
1. Expand authored movement/action coverage: more intermediate walk/stop keys,
   separate climbing/collection/construction poses and earned equipment tiers.
   The eight-frame loops improve the initial two-stride poses; transitions between
   separate contexts can still snap and need authored coverage.
2. Add reviewed per-clip contact/hand/head anchors and a clip metadata pipeline
   before adding more outfit variants; avoid hardcoded per-outfit exceptions.
3. Unify terrain/building/character material rendering, light direction and
   contact shadows. Preserve darkness gameplay and legibility; atmospheric
   effects must not reveal hidden resources or obscure thermal warnings.
4. Couple impact audio, dust and machinery motion to presentation events with
   budgets and reduced-motion controls. Keep simulation and rendering separate.
5. Establish representative scene captures and motion recordings, with explicit
   visual review and frame-time measurements on a modest phone. Passing tests
   alone does not establish animation or art quality.

The fuller 64-drawing animation set intentionally expands startup to about
1.02 MB compressed within a 1150 KB budget. This is a measured art-quality
tradeoff; additional clips should use asset streaming before continuing to
expand the initial pack. Frame decoding remains cached, outside the tick loop.

## Confirmed 3D character rig (2026-10-24)

The owner superseded the frame-by-frame sprite plan after reviewing incoherent
walk sequences and the cost of regenerating them. Use one 3D model and skeletal
rig, preserving the orange hood, cream mask, dark gloves, cream leg wraps and
shoes. Keep the existing world, renderer, controls and rules. Do not create a
separate playable prototype. Displayed facing snaps to eight world directions (N, NE, E, SE, S, SW, W, NW),
using the eight sectors of `src/game/render/character-direction.js`. Movement/action vectors select the
nearest direction; zero input retains the last heading. No interpolation through
intermediate facing angles. Movement and targeting remain unrestricted; internal
skeletal articulation and the flat shading remain smooth and unchanged.

The character uses the 3D rig for spatial posing, not a realistic 3D finish.
Unlit flat-fill shaders use the default world art’s warm orange, ivory and
dark-brown palette, with bold silhouette contours matching trees and rocks.
No directional light bands, gradients, specular highlights or filmic tone mapping.
The shared world lighting overlay still applies after compositing. Contours
share the cloak skeleton; geometry and movement remain unchanged. References:
`packs/default/props/oak.svg`, `packs/default/props/birch.svg` and the
original ivory-mask turnaround (the 2D wanderer pictures were retired in
0.204.0: every player is the 3D rig).

The first integrated version is an empty-handed rig: twenty-one bones, a skinned
cloak, rounded hood and mask, jointed arms, and two-bone leg IK with alternating
stance/swing trajectories. A short real-time start/stop blend settles the last
pose without an idle flash between simulation ticks. Anatomy and proportions are shared across directions.
No generated frame ordering, silhouette crossfades or per-frame model creation.

The 0.140.0 motion pass adds torso roll/twist, counterbalancing hood motion,
flexing elbows and wrists, and four weighted cloak panels with delayed gait
curves. The skinned hem and outline share the cloth weights. Work actions have
separate anticipation/contact/recovery poses; leg IK compensates for crouching.
Idle breathing/head motion use explicit presentation time; steady sign/boat
poses suppress idle motion. All curves are deterministic, bounded and evaluated
from phase/action progress, without a cloth physics solver or simulation work.
Walk follow-through fades through the existing start/stop blend.
The model's source is `src/game/render/rig-model.js`, with its shapes in
`src/game/render/rig-geometry.js` and its arms and legs in `src/game/render/rig-limbs.js` (drawn by `src/game/render/rigged-character.js`); the pure motion
functions are in `src/game/render/rig-motion.js`. Art guidance is in
`art/characters/README.md`. Model polish and further equipment/cargo attachments remain work; this first version is not a claim of finished
production character art or realistic cloth simulation.

Presentation observes the existing distance-based phase. The owner requested a tenfold cadence increase in 0.139.1:
a cycle now covers 2.4 world tiles, roughly 0.65 seconds at base speed.
Movement speed remains unchanged; the gait remains stylized rather than a
claim of world-space foot locking. IK preserves limb lengths and keeps soles above the
local ground plane. Animation never changes gameplay timing or simulation state.

A lazy Three.js module renders onto one reusable WebGL surface, composited at
the character's normal depth in the 2D world. WebGL failure/context loss uses
static facing art. The
module does not enter headless simulations. Keep the initial-load budget, a
separate 180 KB compressed 3D-module budget, bounded geometry/draw calls, and
real-client review at native/close scales and across the full motion loop.

Clipping is an illegal state (Watch, 2026-10-25): no two solid parts of
Mica, Wiki or their gear may pass through each other, and no model may pass
through itself. Solids meet only at declared joints and grips
(`contactsOf()` in `src/game/render/rig-solids.js`). `test/unit/rig-clips.test.js`
sweeps every pose and fails on a clip; the local dev build throws on one.
New gear and poses must pass it; place stowed gear from the coat's shape
rather than by eye, so it neither clips nor floats.

The former 216-clip sprite production matrix is retired, not a remaining
release requirement. Its sources remain
available as historical art, not as an active character-production strategy.

The 0.139.1 face follows the original turnaround: an arched dark opening,
pear-shaped warm ivory mask with broad lower cheeks, shallow depth and larger
flat black oval eyes. The eye artwork follows the curved 3D mask surface, so
profile and three-quarter views retain the same identity.


### Shared 3D source, deliberately 2D presentation (2026-10-24)

Confirmed direction: use shared 3D models for consistent proportions, spatial
relationships, attachments and views throughout visuals and icons. Preserve
the established universe through flat authored colours, strong outlines and
fixed views. Articulate parts that move; static icons do not require skeletons
or live WebGL rendering. Migrate assets incrementally inside the existing game.

The first equipment asset is the pickaxe. `src/game/render/pickaxe-model.js`
is the canonical source for six physical tiers and their baked icon images.
The renderer caches each earned tier, attaching its local grip at the right
palm. Walking carries the tool; swing/build actions use the existing
anticipation/contact/recovery arm curves. Picking, collecting, climbing,
landing, cheering and steady sign/boat poses stow it behind the torso.
Tier zero has no model. Legacy earned levels retain
their compatibility behavior; recipes, yields, unlocks and saves are unchanged.
Early tiers use stone and mineral/fibre construction; later tiers add metal
sockets, bracing and ferrules. No timber or crystal components are introduced.
Icon export records source and image hashes in `art/characters/pickaxe-model.json`
so model changes cannot silently leave stale inventory art. Other equipment
and building/icon families still await migration to this workflow.


### Resource models and earlier art direction (2026-10-24)

The owner rejected the broad v0.135.1 refresh and prefers the earlier warmer
Lanternlight art. Existing building/terrain/mushroom/icon SVGs are restored from
v0.135.0 where later work has not replaced them. Dedicated newer facility states,
the current character rig and shared pickaxe model remain. The white chalk
overlays and sprite lines were reverted too (Watch, 2026-10-25, v0.152.1).

`src/game/render/resource-models.js` owns four actual volumetric models:
mycelium (red mushroom caps and cream stems), stone (warm grey facets), metal
(orange mineral nodules and darker host rock; save key remains `ore`) and living
crystal (pink branching prisms). They use authored flat face colours and explicit
base/collection anchors. Static materials do not need moving skeletons.

The same vertices and 3D curve controls produce projected SVG art through
`scripts/resource-art.mjs`: four inventory icons, stone/metal/crystal deposit
and depleted views, and each resource's small stockpile tiers 0–3. Rounded
screen-space contours finish the 3D projection as a deliberately 2D drawing.
Fungal species keep the restored individual artwork; mycelium's model supplies
the shared material icon and stockpile views. Larger illustrated stockpile
landmarks remain a separate art family. Existing stockpile footprints are kept
in `art/resources/pile-sizes.json`; generated asset provenance is recorded in
`art/resources/models.json`.

All views are baked offline, with bounded instances for stockpiles. The normal
client still draws cached texture-pack images; simulations do no model work.
No generation, resource locations, collection/yield rules, saves, purchases,
crystal protection or colony recovery rules change. Crystal colour is not light:
the models have no emissive light sources and provide no environmental protection.

Inventory readability uses a compact detail form from the same canonical 3D
resource source, with per-resource camera, padding and offset profiles. Essential
crystal branches are thicker and fewer; mushrooms show caps and stems without
roots; stone is less boxy and metal has a dominant nodule. Facet values follow a fixed baked light direction and three material
tones. Inventory views suppress internal facet lines; the outer silhouette stays
outlined. Review actual 24/32/48px icons on both light and dark backgrounds.
Enlargements diagnose construction, rather than establish small-size readability.
These are offline art choices, with no per-frame lights or simulation work.

The owner selected mushroom caps and stems without exposed root/hypha shapes
for the mycelium material model, including inventory and small stockpile views.


The owner requests optional tooltips so players can learn what things are by
inspecting them. Hover/focus explanations share the localized content catalog;
resources explain their roles, and world inspection is restricted to explored
terrain and visible buildings. Passive resource/shop illustrations also support
touch holds; gameplay holds retain their existing actions. This replaces the
earlier wiki-only explanation restriction while keeping normal play uncluttered.

## Character identity — provisional working brief

Owner feedback (24 October 2026): the character has not developed a clear identity
or feel. The simpler 2D version was more likeable and understandable; moving to
3D made the unresolved design more apparent. The owner authorized generating
placeholders for missing decisions rather than blocking progress on a complete
character definition.

The defaults below are authored placeholders, not final owner-selected lore or
a new art direction. Replace them independently as playtesting and art review
teach us more. The written defaults alone do not change movement, equipment,
saves or the machine ending; implemented presentation is tracked below.

| Missing decision | Working placeholder | How it could show in play |
| --- | --- | --- |
| Identity and name | Working name **Mica, the Mender**: a curious, practical travelling repairer. | A recognizable small figure whose earned equipment communicates growing capability. |
| Temperament | Observant, patient with delicate things, quietly determined. | Attentive head poses, careful crystal handling and a brief satisfied settling pose after construction. |
| Motivation | Understand the buried machine and make a lasting contribution through repairing it. | Interest in physical discoveries and the work of restoration. The machine's actual purpose and ending stay open. |
| Relationship to the world | A newcomer learning how this place works through hands-on care and experimentation. | Start empty-handed, learn from discoveries, and build useful equipment and infrastructure. No additional starting tools or progress. |
| Emotional tone | Warm, approachable and capable, with gentle physical humor. | Small readable reactions to success and recoverable mishaps. Animation must never delay an input or add a gameplay penalty. |
| Silhouette and proportions | Compact body, a broad soft hood, readable mittens and sturdy boots; a coat whose overlapping pieces feel intentionally made. | Test front, side and back silhouettes at actual world size before adding detail. Treat exact proportions as an art-review question. |
| Face | Keep the recognizable ivory face and dark eyes as the initial placeholder. Explore warmth through eye placement, head pose and body language. | Expressions must survive the small world view. Facial anatomy, mask interpretation and identity remain open. |
| Material and palette | Warm orange cloth, ivory face and restrained brown contours sampled against the restored illustrated world. | Broad color regions and consistent outlines. Extra seams and ornaments must earn their readability. |
| Movement personality | Short purposeful steps, relaxed settling and attentive anticipation before delicate actions. | Preserve eight displayed headings and the shared rig; motion timing follows the actual movement and action rather than adding control latency. |
| Progression expression | Competence becomes visible through tools, carrying equipment and actions already earned in that world. | Reuse each physical equipment model and its gameplay ownership rules. Character styling grants no equipment or bonuses. |
| Story delivery | Physical discoveries and brief reactions carry the initial identity. | No new dialogue system or mandatory introductory sequence is needed for this placeholder. |

Working one-line brief: **A small, curious wanderer who learns to care for an
unfamiliar world by making things, then follows that curiosity below to repair
its sleeping machine.**

Use this brief to evaluate future art, not as evidence that a redesign is already
implemented. First judge whether a still silhouette and a few seconds of movement
communicate the intended feel in the existing world. Keep illustration quality,
character identity, motion quality and technical rendering as separate review
questions. The historical comparison is reference material, not an automatic
choice to restore a particular old renderer.

### Concrete provisional direction: Mica, the Mender

Following the owner's instruction to choose a plausible complete direction and
revise it later, the current authored working character is **Mica**, nicknamed
**the Mender**. The name, backstory and choices in this section are provisional;
they provide a coherent reference for implementation rather than a new list of
questions for the owner. The first live implementation is tracked below;
the backstory remains a working reference.

**Who he is.** Mica is a small hooded travelling repairer who has spent his life
making other people's damaged things useful again. He arrives with practical
knowledge and the clothes he wears, but no tools, supplies or inherited gear.
He is an adult expressed through compact illustrated proportions. His competence
comes from patient observation and work rather than extraordinary powers.

**What he wants.** He wants to complete something that will outlast him. Evidence
of the buried machine offers a project large enough to matter: understand it,
build the settlement that can support its repair, and finish the work properly.
He begins with curiosity, not knowledge of the machine's purpose. Discoveries
still reveal that purpose progressively; this brief does not decide the ending.

**The contradiction that gives him personality.** His hands are careful, but his
curiosity is impatient. He can patiently tend a fragile colony, then lean a little
too far to inspect a curious mechanism. He takes responsibility for his mistakes
and tries again. These are expressive habits, not forced player errors, damage
rolls or extra maintenance work.

**Emotional arc.** At first he wants to prove he can fix the impressive broken
thing. Over the course of restoration, his concern grows to include the living
colonies and infrastructure that depend on his work. His eventual understanding
of what the machine does must remain compatible with this movement from personal
achievement toward care and responsibility. Its final moral framing stays open.

**How he meets the world.** He observes before using force. The forests are places
to forage and cultivate, not timber to consume. Living crystal calls for gentle,
protected handling. Familiarity is shown through relaxed, competent action rather
than additional dialogue or an explanatory speech. He can be funny through quiet
physical reactions: a little startle, an embarrassed recovery, a pleased step
back to admire a repair. These never delay or redirect the player's commands.

**Recognizable visual identity.** Preserve the orange hood and ivory face, but
build a compact, broad silhouette with substantial mittens and sturdy boots.
The hood is soft and slightly lopsided rather than a perfect dome. The coat has
an overlapping front and a clear split at the hem, so it reads as worn clothing
and supports leg motion. One broad repair patch can suggest his habits if it is
readable; extra tiny seams and charms are unnecessary. Warm ochre-orange cloth,
ivory and brown outlines should sit beside the restored trees and mushrooms.
His face remains simple and approachable; eye placement and head angle carry
attention, with shoulders and hands carrying the larger emotion. Avoid adding
surface detail to compensate for an unresolved silhouette.

**Animation vocabulary.** Walking is a compact, grounded stride with easy arm
swing and gentle hood/coat follow-through. Inspecting means a small head tilt and
forward attention. Gathering uses a deliberate reach; construction ends in a
brief satisfied release of the shoulders; crystal handling draws the hands in
protectively. Successful work feels rewarding without becoming a celebration on
every repetition. These are visual overlays on real actions. Preserve movement
speed, action deadlines, responsiveness, eight displayed headings and fair rules.

**Progression.** At the start the same character is visible without tools or a
backpack that implies unearned carrying equipment. Earned baskets, picks and
protected carriers make his growing capability visible through the shared
physical models. The character remains identifiable when equipment changes and
when viewed from behind; upgrades do not replace his personality with a new
costume theme. Knowledge and records remain the only carry-over to a new world.

**First visual acceptance target.** Use the existing rig and restored world as
the production base. Review a compact silhouette, a front/side/back face read,
and idle/walk/gather/carry gestures at actual gameplay scale in all eight
headings. The initial aim is that he reads as a warm, attentive, capable little
repairer before the player reads this biography. Background writing is support
for visible choices, not a substitute for them. No separate playable prototype,
new renderer or gameplay redesign is required by this brief.


### First integrated Mica presentation (v0.143.0)

The owner asked to develop this direction and bring him into the existing world.
The shared rig now implements a broader asymmetric hood and softer ivory face,
larger mittens and boots, shorter authored legs and upper body, a split coat hem
and a broad skinned repair patch. Unlit world-palette fills and eight snapped
body headings remain. The patch and hem share the coat skeleton.

The pure presentation pose adds a short blink and a finite curious idle tilt.
Construction recovery includes a small attentive head release within the existing
action duration. Signing/boat steady mode disables these personality gestures.
Neither observation nor reaction adds a gameplay action, wait or input delay.

When actual new-world cargo contains a starter or harvested crystal, a protective
two-hand pose shows an exposed specimen or closed container according to earned
carrier equipment. Working actions take precedence; pickaxes stow during the
carry. These are cached, non-emissive models, not new resources or protection.
The rules still determine exposure and condition. Other equipment models remain
separate future art work; this pass does not claim complete equipment coverage.

Hover inspection over Mica uses his localized catalog name and a short character
description. The full backstory remains a provisional development brief; no
new narrative quests, dialogue or machine ending have been added. The existing
compatibility sprites remain for legacy friends and WebGL fallback.
Review personality at real world scale as well as in enlargements.


The owner found Mica's feet too box-like. The v0.143.1 presentation replaces
the extruded rectangular shoes with rounded boot lasts: a smooth toe, narrower
heel and curved instep over a slim brown sole. Ankle pivots, facing, movement
and action timing remain the same. Geometry stays inside the gait's existing
conservative foot-clearance envelope; the footfall solver still owns contact.


The owner requests an always-present outline around the whole character.
In v0.143.2 the default rig derives one continuous dark ink contour from the
finished figure's alpha image. It covers the hood, cloak, gloves, wraps, boots
and visible tools/cargo at a consistent image-space width. Per-piece expanded
hulls are removed; the deliberate inner face opening remains. A single cached
multisampled render target and contour pass preserve the flat palette. This
changes presentation only; it adds no collision area, time, inventory or actions.
Rendered-edge checks cover headings, gait, work and cargo and reproduce the
previous missing-outline failure.

No wireframes anywhere (Watch, 2026-10-24: "outlines around the whole
object? sure. but the goal is to make the 3D models feel and look more 2D").
Ink traces only the silhouette of a whole object; faces, parts and mesh edges
are never inked inside it, and shape inside reads from flat value planes
alone. Since v0.150.0 this covers the baked resource art (icons, surface
props, piles) and the pickaxe, whose inverted-hull shell was removed.


### Tool-use correction (v0.144.0)

The owner requests believable use of every visible work tool. Pure work
constraints in `src/game/render/work-motion.js` solve fixed-length arms toward
actual grip positions. Mining uses the existing pickaxe geometry, an outward
wind-up that clears the hood, a driving hand sliding up/down its shaft, a lower
guide grip, a forward/down stroke and recovery. The torso hinges from the hips;
all arm axes reset before constraints so a pose cannot inherit old rotations.

`src/game/render/work-equipment.js` supplies bounded cached physical baskets
for earned levels and a non-emissive hooded lantern for actual cultivation gear.
The basket follows the left palm throughout gathering and recovery, remaining
upright while the torso bends. The right hand reaches and returns toward its
opening. The owned lantern sits outside the coat on the belt and its control
gesture reaches that model. Neither prop grants yield, capacity or light.
Construction stows the pickaxe and uses two assembly presses; no unowned hammer
is invented. Planting/tending, collecting, cargo handling and climbing retain
appropriate free hands. The compatibility build pose no longer selects mining
artwork or adds a pickaxe as a hammer. Other authored custom art remains intact.

Repeated work receipts do not restart the active visual cycle. One pending
cycle coalesces repeat receipts, captures observed facing/work type, and is
discarded after time away rather than replaying a backlog. Different actions
can interrupt promptly. These fields stay in presentation memory, not saves or
wire-format additions. Core action/earn deadlines and input throughput remain
unchanged. Visual work is not a new requirement to wait before gathering.

Review actual rendered grip contacts, empty-handed cases, direction coverage,
continuous arcs, planting/tending, belt interaction and complete playback at
world scale. Keep gameplay interaction range unchanged; this pass does not
replace the game's abstract reach rule with a physical collision requirement.


### Ground and standing-object layering (v0.177.2)

Paint the floor before standing objects, retaining their north-to-south row
order against scenery. A flat tile must never erase feet or shadows that
extend across its edge. Genuinely higher foreground terrain masks overlapping
pixels with local, viewport-bounded height queries. Unseen mine rock uses the
existing uniform wall height; it never exposes hidden geology. Overlapping
terrain masks subtract a union, with no canvas save/clip on clear ground.
The faint visibility pass paints the figure without a second ground shadow,
including aboard a boat. Building-placement ghosts follow the same occlusion;
Wiki focus keeps its independent outline path and map mode is unchanged.
Rendering faults restore clipping state. No rules, saves or timings change.
Scenery wholly outside the viewport is rejected before light and foreground
queries or drawing. Bounds include upright art, mushroom overhangs, shake,
ground shadows and an antialiasing margin; an offscreen foot alone never
justifies hiding a visible tree or deposit. Animated stockpile bounds include
their current position and size. Rendering still targets 30 FPS everywhere.


### Current-world playtest contract

A developer playtester may choose ordinary player actions to validate a
cultivation world. This is separate from legacy AUTO, which does not act in
these worlds. Begin empty-handed on a reserved fresh seed, use observed terrain
and public map markers, and obey the shared controller/rules for all movement,
gathering, purchases, construction and cultivation. Acceleration advances game
ticks without waiting for wall time; it grants no resources or extra actions.
A win requires restoring all three machine sections, installing a viable heart
and safely activating the machine. Verify completion after saving and loading.
The real client should replay the entire recorded journey, retain every saved
gameplay field and report no caught or uncaught faults; a near-win checkpoint
is only an ending check. The replay clock/command hook is local-development
only and does not enable AUTO or new player-facing controls.

### Message feedback (Watch, 2026-10-28)

- A repeated blocked-action notice gives its first warning immediately, then
  occasional reminders (initial tuning: ten seconds), without per-tick log spam.
- With Messages collapsed, each new message briefly appears in a cute rounded
  bubble just above the button, then animates into it. Different messages use a
  short queue. Reading time is about 2–4 seconds, longer for long text.
- The persistent log remains available for reading at the player's pace;
  previews do not intercept movement or other world gestures.

### Zoom controls (Watch, 2026-10-28)

The game-view zoom panel is always horizontal and directly below the four
main resource counters, including portrait phones, landscape and desktop.

### HUD grouping and collapse hierarchy (Watch, 2026-10-28)

Implemented in v0.180.0:

- Resources and essential action buttons remain visible. Battery, depth,
  friends and developer stats may collapse into compact indicators.
- Group controls by their purpose and the player's task, not merely by
  where they happen to sit on screen.
- Construction and building improvements share a Settlement menu. Equipment
  crafting and equipment upgrades belong under Equipment (confirmed by Watch).
- When space runs out, collapse developer stats first, then
  secondary status details, and expanded Messages. Essential actions remain
  accessible. Collapsing hides detail, not access to the underlying feature.
- Secondary equipment actions may live behind one expandable Equipment
  control. Gather and the relevant ladder action remain directly accessible.
- Keep controls predictable: warnings do not automatically expand Equipment,
  reveal extra controls, or rearrange the HUD. The player explicitly opens
  collapsed groups. The current small set of equipment warning cases does
  not justify context-triggered exceptions (confirmed by Watch).
- Defer the design of arriving-message previews on crowded screens; the
  existing bubble behavior remains the current implementation until that
  decision is revisited.

Open design questions:

- Further visual styling of message arrivals remains deferred. The existing
  queue and animation remain; stable anchors and regions are confirmed below.

Stable HUD regions (confirmed by Watch, 2026-10-28):

- Opening Equipment must not move the Messages button or its preview anchor.
  This applies to mobile and desktop. The current global vertical reservation
  causes an unrelated left-side control to move even when the right-side card
  has ample horizontal room; that behavior is to be replaced.
- Design mobile and desktop as deliberate arrangements of the same semantic
  groups. Use available desktop width; do not apply narrow-screen compromises
  indiscriminately. Keep essential controls predictable and dedicated menu
  entrances intact.
- Define stable HUD regions and explicit panel behavior before adding further
  overlap exceptions. Verify position stability as well as visibility,
  reachability and non-overlap.
- The version/changelog control always occupies the Settings column directly
  below the gear and matches its width. Its compact label sits within a full
  touch target; a news badge cannot enlarge the column. Solar status and
  opening menus never replace, hide or relocate it (Watch, 2026-10-28).
- Equipment remains a small card anchored to its action region on phones.
  Previews remain above the fixed Messages button. On roomy desktop screens,
  the left message log can stay open alongside Equipment or a right-side menu.
- Compact screens share expanded disclosure space, so opening Equipment may
  fold the log without changing its saved preference. That policy never moves
  the Messages button, its preview anchor or other essential controls.
- Short landscape screens put Messages at the lower left, with Invite beside
  it, and reserve a left preview column clear of the right-side card. The
  expanded log shares the card region and clears Invite and the action dock. Portrait
  screens reserve a preview band below the card. These regions depend on the
  viewport and permanent controls, never on which panel is open.
- Implementation: 1024px wide and more than 500px tall uses independent left
  and right regions; smaller/shorter screens default to compact status. The
  right-side desktop sheet leaves the resources and action dock accessible.

Equipment opens a compact card first; crafting is a deliberate second step.
Menus have dedicated entrances rather than shared navigation tabs (confirmed
by Watch, 2026-10-28). Equipment → Craft, Settlement and the trophy open their
own titled menus. Beyond has a dedicated Settings button when unlocked in a
solo world, with Back returning to Settings. Existing legacy progression
shortcuts remain available. Removing tabs changes navigation, not unlocks,
world rules, earned progress or saved seen-offer keys.
The card names the group and separates its actual tools from crafting and
dismissal. Close is a quiet, labeled header action, never an equal equipment
slot or a standalone multiplication sign. All targets remain at least 44 pixels.
The Equipment button highlights and toggles its card; outside input, Escape
and phone/browser Back also dismiss it. Short landscape screens place Craft
beside the tools rather than requiring scrolling to reach it.
Settlement combines construction and improvements in one menu, with existing
sites named by their coordinates on the current layer. Improvements use normal
approach-before-action commands. This is a presentation reorganization: costs,
physical rules, save formats, and purchased equipment do not change.

The shared HUD policy bounds optional detail by the available vertical room.
The world-status and metadata groups share one secondary row below resources
and zoom. At tight sizes, performance becomes a one-line details link, friends
become a count, and the layer gauge folds while the layer/map control remains.
Automatic log compaction does not overwrite the player's saved preference; a
player can still explicitly open Messages. On compact screens, opening Equipment
folds the log and opening Messages dismisses Equipment. On roomy screens both
can stay open. Messages and preview anchors stay fixed in either case; no
component is positioned from another component's open card bounds.
No warning opens the tray. Immediate actions and group buttons retain their
slots across compaction; viewport changes adapt dimensions, not their order.


### Fullscreen — confirmed, 2026-10-29

- Settings includes a full-screen control for the whole client: the world,
  HUD, menus and dialogs. The actual browser state determines its on/off value.
- Enter only through an explicit user gesture. Do not persist or automatically
  restore fullscreen, reload the world or change game rules on entry/exit.
- Support standard and prefixed Safari fullscreen APIs. Browser-initiated exits
  update Settings. Permission failures remain recoverable and explain the issue.
- Support all four orientations and available viewport sizes without locking
  orientation; keep existing safe-area and responsive-layout behavior. The
  installed-app manifest explicitly allows any orientation.
- Platforms may forbid webpage fullscreen: current iPhone Safari is one. Keep
  the Settings entry useful with Home Screen/install instructions instead of
  pretending to fullscreen. Installed or system-controlled views explain their
  controls; the webpage cannot force those modes to exit.
- Browser compatibility reference: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data/blob/main/api/Element.json),
  `requestFullscreen` (checked 2026-10-29): Safari on iOS
  supports it on iPad, with a system exit overlay, but not on iPhone.

### Purchase notifications — confirmed, 2026-10-29

Remove all NEW badges from HUD controls, crafting/construction lists, progression
families and release notes. Remove their affordability polling and tracking.
Do not add a replacement readiness notification system yet. Existing saves
and unused notification-history storage remain intact.

### Remove manual shutters — confirmed, 2026-10-29

Remove facility open/close controls, state, visual variants and machine repair /
activation prerequisites. Crystal chambers, vaults and the machine intrinsically
block light for their contents and interactions. This replaces the earlier
manual access/exposure tradeoff. Planting, tending and transfers need no toggle;
tending requires safe temperature, not darkness outside the building.

Cooling, heat damage, tending injuries, wild-colony light sensitivity, exposed
cargo damage, carrier protection and the stolen-heart requirements remain.
Old open and closed saves load with their contents, health, quality, routes and
restoration intact; retire only the obsolete facility flag. No format bump.

### Focus the playable win route — decisions in progress, 2026-10-29

Confirmed by the player: use the strict minimum needed to activate the machine;
manual gathering supplies the win. Optional producer, support and storage
systems (except heart shelters, kept for recovery) remain in the game and visibly locked for later progression. Propose
meaningful provisional unlock requirements rather than a vague future label.
Optional actions are locked even for previously earned items/buildings, but
every building, stored resource, upgrade, route and completed world is kept.

Resolved choices: machine activation unlocks optional systems for post-win play.
Until then, optional producers, depots, vaults and conduits pause without losing
stored output, routes or upgrades. Their optional interactions are also locked.
The minimum kit keeps a lantern, surface solar panels and water wheels for
recharging, and heart shelters for
recovery, including existing hearts too damaged to install. Shelter storage,
healing and retrieval remain available throughout the chapter.

Basket purchases and use, flares, reinforcement, ordinary producer/support
buildings, vaults and conduits unlock after activation. Picks work through the
starter tier (internal level 3) and boots through their first crafted water-walking
tier (level 2); further upgrades unlock after activation. Higher earned tools
remain saved but use the chapter's effective tier until then. Old inventory and
buffers are never trimmed when a temporary capacity is lower. Completed and
legacy worlds retain their appropriate progression; the focus applies to
unfinished living-crystal worlds. Guidance asks for manual gathering, never a
locked producer. All locks are canonical core checks shared with the UI.

### Earnings clarity (2026-10-29)

The owner chose separate views of production, resources waiting in buildings,
and packs. Spending records actual payments from this update onward, with
older saves explicitly partial and reconstructed holdings labelled estimates.
The mushroom-species catalogue's permanent home remains undecided: retain it
in a collapsed section for now and ask the owner about placement later.

### One carried light and charging — confirmed 2026-10-29

Mica may have one active carried light: lantern or flare. Igniting a flare
switches off the lantern; switching on the lantern extinguishes and spends the
remaining flare. Failed actions leave the working light alone. In legacy
worlds the automatic lantern resumes after a flare burns out. Paused locked
flares remain saved without occupying the active slot; activation cannot
create two sources. Old overlapping saves select the remaining flare while
retaining equipment, charge and resources. Sunlight and placed lamps remain
independent world sources; this is not a one-light-per-world restriction.

Both light controls are available on every layer, with identical progression
and material rules. Flares remain optional content unlocked by activation.
Solar panels and water wheels are essential infrastructure available before
the win in new worlds: Build → On the water on the surface. Existing physical
placement and contact rules apply: solar on water, wheel on a river, stand
beside the charger, ten seconds from empty to full, solar by day and wheel
at any hour. They were unintentionally omitted by the crystal-world menu
early return in commit 560abcf; charging was never deliberately retired.

### Opt-in performance warnings (2026-10-29)

Developer diagnostics automatically open a compact, non-pausing card when
performance degrades, only while diagnostics are enabled. The player can
collapse it into a pill; a new cause or significantly worse slowdown may
reopen it. Keep measurements and smaller observations available for debugging
in both languages. This tool changes no simulation rules or saved progress.

### Rendering limit (2026-10-29)

Target 30 FPS on every device and in the developer super-speed viewer, both
while acting and while standing still. There is no idle throttling or rate option. Rendering limits never slow canonical
simulation ticks or restrict headless simulation throughput.
