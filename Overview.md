# RillFX

RillFX is an Unreal Engine plugin for short streams, terraced channels, basin outlets, falls and taps. The water is simulated, so it reacts: close a gate and the pool behind it rises, the fall below thins, tears into rivulets and stops, and the last litres still land.

It adds three placeable water actors, editable materials, editor presets, Blueprint examples and a showcase map. You can set everything up in the editor and in Blueprint.

[Guide](Guide.md) · [Side intake](SideIntake.md) · [Save and rendering](SaveAndRendering.md) · [Tests and compatibility](Validation.md) · [Model and literature](Research.md) · [Support](Support.md)

![The showcase circuit from above: the spring basin, the round tap, the stepped troughs and their falls](Images/Showcase/12-Circuit.jpg)

*RillShowcase, the map included in the plugin, in Play.*

## What it does

| Part | What you get |
| --- | --- |
| **RillFX Basin** | A pool with a crest, an outlet, a drain and ripples |
| **RillFX Channel** | Running water along a spline, with stones, gates, uneven banks, overflow and hydraulic jumps |
| **RillFX Spout** | A falling sheet, a round jet or a dripping tap, which carries water from one body to the next |
| **RillFX Water Probe** | A component for feet and props: splashes, impact events and simple buoyancy |
| **RillFX Water Sync** | The same water for every player of a multiplayer game |

It also covers:

- sheets that split around stones, cling to a wall at low flow and break into rivulets;
- banks that spill, drip and dry;
- steep chutes that whiten, and channels that carry their water uphill on purpose;
- mist, sunlight on the bed and sound, made from what the water does;
- saving and restoring a running circuit;
- water far from every player that sleeps, and goes on when they come back;
- baking background water into static meshes.

RillFX is made for metre-scale water: garden streams, stone runnels, fountains and small weirs. It is not an ocean, lake or flood tool. [Model and literature](Research.md#limits) lists what it leaves out.

## What sets it apart

RillFX is made for water that the player works, such as a gate puzzle, a mill race or a garden to irrigate.

- **One circuit, counted in litres.** What leaves a pool is in flight, then lands in the next one. Over ten seconds, a circuit of about 2,450 L [balances within 0.0000003 L](Validation.md).
- **[Gates](Guide.md#gates-and-outlets) that hold the water back.** Close one in play: the pool rises, spills over its banks, and the fall below runs dry.
- **[The same water for every player](Guide.md#play-in-multiplayer).** In the showcase, each client stayed within 5 L of the server's 4,300 L, and within 8 L while packets were lost. A player who joins gets the running water.
- **[Saves](SaveAndRendering.md#save-and-restore-a-circuit) that keep the water in flight.** A restored fall goes on where it was.
- **The same litres at every [graphics quality](Guide.md#follow-the-players-graphics-settings).** A low setting draws less, and moves as much water.

How does that compare? The public pages of six other water tools for Unreal were read on 28 December 2026. Four of them say that they do not keep the simulated water, or its volumes, in step between players. Two describe their rivers as separate bodies or independent simulations. No tool was installed or timed.

For an ocean, a large lake, underwater views or a boat, choose another tool.

## Supported versions

Unreal Engine 5.7, 5.8 and 5.9, on Windows x64 only. The modules are not built for Linux, macOS, consoles or mobile, and the water actors are missing there.

RillFX needs the **Procedural Mesh Component** plugin, which ships with the engine. It does not need Niagara or Epic Water.

## Install

1. Close the editor. Put the plugin at `YourProject/Plugins/RillFX`, so that the descriptor is `YourProject/Plugins/RillFX/RillFX.uplugin`.
2. Use the package made for your engine version. For another engine build, compile the included source: build your project's **Development Editor** target.
3. Open the project, enable **RillFX** in the Plugins window and restart.

![The RillFX entry of the Plugins window, ticked](Images/Editor/Plugins.png)

*RillFX enabled in the Plugins window of Unreal Engine 5.8.*

The package holds the source and the editor binaries, so it also works in a Blueprint-only project. Packaging a game builds the runtime module for that game, which needs the C++ toolchain of your engine version.

## Open the showcase map

1. In the **Content Browser**, open **Settings** and turn on **Show Plugin Content**.
2. Open **RillShowcase** in **RillFX Content → Examples**.
3. Press **Play**. Fly with W, A, S, D, E and Q and look with the mouse.

The map runs the plugin's features in one circuit: a spring with a floating ball, terraced troughs, moving gates, a ledge in a fall, a brook, a side intake, a tap, mist, sunlight on the bed, sound, and a save and restore of the running water. The map shows neither baking, which is an editor command, nor **Flow Uphill**. A caption names each one. The [Guide](Guide.md#open-the-showcase-map) follows the circuit.

![Captions beside the middle trough's fall, the side intake and the flume](Images/Showcase/13-Captions.jpg)

*In Play, a caption beside each feature names it.*

## Place your first water

Choose **Window → RillFX → Basin and two channels** in a lit level, then press **Play**. The preset places water only: add your own walls and floors around it.

![The Window menu open on RillFX, with its Place water, Bake selected water and Diagnostics entries](Images/Editor/RillFXMenu.png)

*Window → RillFX. Entries that need a selection stay grey until you make one.*

From there, the [Guide](Guide.md) shows how to connect bodies, build a cascade from a path, add gates and stones, and check the level.

## Find a task

| To do this | Read |
| --- | --- |
| Connect two bodies with a fall | [Connect two bodies](Guide.md#connect-two-bodies) |
| Open and close water during play | [Gates and outlets](Guide.md#gates-and-outlets) |
| Carry water uphill | [Flow Uphill](Guide.md#carry-water-uphill) |
| Feed a second channel from a stream | [Side intake](SideIntake.md) |
| Save the water with the game | [Save and rendering](SaveAndRendering.md) |
| Share the water between players | [Play in multiplayer](Guide.md#play-in-multiplayer) |
| Stop computing the water far from the players | [Let far water sleep](Guide.md#let-far-water-sleep) |
| Lower the cost | [Cost](Guide.md#cost) |
| See what was tested and measured | [Tests and compatibility](Validation.md) |

## Conventions

- Lengths are in centimetres, speeds in cm/s, volumes in litres and flow rates in L/s.
- Keep water actors upright and at scale 1. Turn them around the vertical axis only.
- A basin's origin is the middle of its floor, and its outlet faces local +X. A channel follows its **Bed** spline, placed on the floor, in the direction of flow. A spout starts at the lip.
- Left and right are those of someone looking downstream.
- Water connects by reference. A spout takes water from its **Upstream** body and gives it to its **Receiver**. Set the inflow of a body to zero when all its water comes from upstream.

## Shipping

- Package for Windows x64.
- The water's materials belong to the plugin's content. Keep a reference in your level to any variant you set only from Blueprint, so that it is cooked.
- The editor module holds the menu and the checks. It is not part of a packaged game.
- Check the packaged build in your own lighting.

## Release notes

### 1.0.0

The first public release.

- **Water:** basins, channels and spouts, the path guide, the water probe, and the presets in **Window → RillFX**.
- **Control:** outlet valves, sliding and undershot gates, bank overflow, **Divert Water**, **Design Sill** and **Flow Uphill**.
- **Falls:** three sheet renderings, round jets, drips, rivulets, clinging sheets and up to four rounded obstacles.
- **Effects:** splashes, foam on steep chutes, mist and sunlight on the bed, which follow the player's graphics quality, and sound, which gets simpler with distance.
- **Game features:** save and restore, multiplayer, and baking to static meshes.
- **Examples:** the **RillShowcase** map, **BP_RillSideIntake**, **BP_RillGateCycle** and **BP_RillWaterCheckpoint**.
- **Platform:** Windows x64, Unreal Engine 5.7, 5.8 and 5.9.
