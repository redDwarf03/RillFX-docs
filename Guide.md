# Install and tune RillFX

This guide covers RillFX 1.0.0 for Unreal Engine 5.7 to 5.9 on Windows x64. [Install the plugin](Overview.md#install) first.

## Open the showcase map

In the **Content Browser**, turn on **Show Plugin Content**, open **RillShowcase** in **RillFX Content → Examples** and press **Play**. Fly with W, A, S, D, E and Q and look with the mouse.

![The showcase map open in the editor, with the Upper trough channel selected in the Outliner and in Details](Images/Editor/Overview.jpg)

*RillShowcase in Unreal Engine 5.8, in a blank project.*

A spring feeds two troughs, a brook and a pond, with a fall at each step. A side intake feeds a flume beside the brook, and a round tap fills a washstand. A ball drops into the spring as play starts, splashes and floats. Mist hangs over the strong falls, sunlight moves on the bed, and every fall and stream has its sound. The cycle repeats every 50 seconds:

| Time | What happens |
| --- | --- |
| 2 to 16 s | The upper gate closes. Its pool spills over both banks, and the first fall tears into rivulets, then clings to the wall. |
| 16 s | The gate opens. The wet stones drip, then dry. |
| 20 s | A checkpoint saves the circuit. |
| 21 to 48 s | The flume's gate lowers, and a hydraulic jump forms below it. |
| 50 s | The water saved at 20 s comes back. |

Two Blueprints drive the map:

- **BP_RillGateCycle** opens and closes a channel's gate on a timer, and can move an actor drawn as the gate's panel.
- **BP_RillWaterCheckpoint** [saves and restores a circuit](SaveAndRendering.md).

Duplicate an example into your own content before you change it: a plugin update replaces the plugin's content.

## Place your first water

Work in a lit level. Each preset below can be undone.

| Entry | What it places |
| --- | --- |
| **Basin and two channels** | A basin that falls into a channel, then into another |
| **Tap and bowl** | A round jet over a bowl that drains |
| **Add a terraced path** | A guide spline, to [build a cascade](#build-a-cascade-from-a-path) |

The water appears at the selected actor, or in front of the camera. Press **Play** or **Simulate** to run it.

![A basin, two channels and their two falls, selected in an empty level after Basin and two channels](Images/Editor/PresetCascade.jpg)

***Basin and two channels** in an empty level.*

![The same actors running: water leaves the basin and falls from one channel into the next](Images/Editor/PlayCascade.jpg)

*The same actors in **Simulate**.*

The presets place water only. Build the walls, floors and stones around it.

## Connect two bodies

1. Place the two bodies at different heights, upright and at scale 1.
2. Select both, then choose **Window → RillFX → Connect two selected water bodies**. A spout appears at the higher outlet.
3. Set **Inflow Litres Per Second** to zero on the lower body if only the fall should feed it.
4. Click **Preview Jet** on the spout and check that **Receiver Coverage** is close to 1.

![A basin and a lower channel selected in the viewport, with Window → RillFX open on Connect two selected water bodies](Images/Editor/LinkMenu.png)

*With both bodies selected, the entry becomes available.*

If the water misses, use **Aim at Receiver**, or change the spout's exit speed. Water that lands nowhere is counted in **Escaped Litres**.

Several spouts can leave one body. Their **Weight** values share the flow: 3 and 1 give 75 % and 25 %.

**Limits**

- A spout never bends around scenery. [Check the level](#check-a-level) to find walls in its way.
- A receiver that stands above the lip gets no water.
- When the receiving water rises over the outlet, it slows the flow, then stops it. Water never flows back up. **Get Outlet Submergence** tells how far the outlet is drowned.

## Build a cascade from a path

1. Choose **Window → RillFX → Add a terraced path**.
2. Move the spline points onto the floor, from high to low: one point at each lip and one on the floor below it.
3. Set the width, the depth, the supply and the sheet's width on the guide.
4. Select the guide and choose **Build water from selected spline**.

![Three channels and two falls built along the terraced path guide, selected](Images/Editor/PresetPath.jpg)

***Build water from selected spline** on the default path.*

Each terrace gets a channel and each steep step a fall. Only the first channel has an outside supply. To change the path, undo, move the points and build again. Any actor with one open spline works too.

**A fall or a chute?** A sheet in free fall leaves the rock and whitens as it breaks up on the way down. A channel down the slope stays on its bed: clear at its top, then white, the more so the steeper it is. It is mostly white at 45° and stays clear under about 20°. For a chute, raise **Slope Degrees** on the guide above the slope before building, and keep the channel's **Sill Height Cm** at 0. **Aeration** sets how white it gets, and 0 keeps it clear.

**Limits:** leave at least 12 cm of floor on each side of a fall. One build covers at most 1 km and 31 falls.

## Shape a channel

Place the points of the **Bed** spline on the floor, in the direction of flow. Then set the width, the initial depth and the inflow. Call **Reset Flow** after a change of shape during play.

| Setting | Effect |
| --- | --- |
| **Sections** | Distances to the left and right bank along the spline, for a stream of uneven width |
| **Bank Ramp Cm** | Width of the slope inside each bank. 0 makes a vertical wall. |
| **Bank Margin Cm** | Dry ground beside the stream that the water may cover |
| **Outlet Width Cm**, **Outlet Offset Cm** | The opening at the end, measured between the stones. 0 keeps the full width. |
| **Sill Height Cm** | Height of the crest at the end. Leave it at 0 where fast water should run off freely. |
| **Length Cells**, **Width Cells** | Size of the grid. More cells show more detail and cost more. |

![Details of the Brook channel filtered on Bank: Sections with six elements, Bank Ramp Cm, Bank Margin Cm, the spill and drying settings](Images/Editor/ChannelBanks.png)

*Type **Bank** in the Details search box to list the bank settings.*

To size a sill, call **Design Sill** with the opening's width, the water depth and the flow you want. It returns false when the flow is impossible.

**Scan Bed** reads the height of static scenery under the channel. Clear or repeat the scan after you move that scenery. A bridge above the channel can hide the floor: lower **Trace Height Cm** in that case. Banks that stand higher than that over the spline are still found, but not a sheer cliff: raise it over the cliff. The water runs on under a scanned bank by up to one cell, and the ground you see hides its end, so keep that ground where its collision is. On a scanned bed, the ground makes the banks: **Sections** only say how far the water may go. Draw them a little past the water's edge, or leave them empty.

To create a channel during play, call **Spawn RillFX Channel** with its bed points.

### Carry water uphill

For a brook under a spell, draw the **Bed** spline from the foot to the top and turn on **Flow Uphill**. The water climbs as deep and as fast as it would run down the same slope. This breaks gravity on purpose, and it is off by default: without it, water stands at the foot of a climb.

![A brook among stones that climbs a grassy bank, over a step and round two bends](Images/Uphill.jpg)

*Water that enters at the lower left and climbs 1.3 m.*

- Steps drawn in the spline are climbed too. A ledge that only **Scan Bed** found holds the water back.
- At the top, link a spout to take the water. Without one it fades out over the last 40 cm, so hide that end among stones.
- A physics body with a **RillFX Water Probe** and **Apply Forces** is carried to the top.
- Call **Reset Flow** after changing the option during play.

## Gates and outlets

| To do this | Call |
| --- | --- |
| Open or close the outlet of a basin or channel | **Set Outlet Opening**, from 0 to 1, with a duration |
| Shut a channel's outlet at once | **Set Outlet Closed** |
| Place a sliding gate inside a channel | **Set Sluice** |
| Place a gate that lifts from the floor | **Set Undershot Sluice** |
| Move either gate | **Move Sluice**, from 0 to 1, with a duration |
| Change the flow of a tap with no source | **Set Flow Rate** |

RillFX draws no gate. Move your own mesh with **Current Outlet Opening**, or with **Get Sluice Transform**, **Current Sluice Opening** and **Get Sluice Gap Cm**.

![The flume's undershot gate in the showcase during Simulate, with the water downstream of it](Images/Editor/SimulateJump.jpg)

*The showcase's undershot gate, with a hydraulic jump downstream.*

Water already in the air still lands after a gate closes. Behind a closed gate the water keeps rising while it is fed, so stop the supply or let the banks spill.

**Get Hydraulic Jumps** lists the places where fast water jumps back to deep water, with a position and a strength for your own effects.

**Limits**

- Each channel holds one inner gate.
- A gate has no top: water cannot flow over it.
- Half an opening does not mean half the flow, which also depends on the depth.

## Let the banks spill

1. In **Banks**, turn on **Spill Over Banks**. Without it, the banks hold any level.
2. Set **Left Crest Cm** and **Right Crest Cm**, the height of each bank above the bed. **Sections** can set their own.
3. Set **Bank Top Width Cm** and **Spill Drop Cm** to match your stones. They draw the spill and its drops, and do not change how much water leaves. The width also sets how fast the top drains and dries.

![The upper pool spilling over both copings behind the shut sliding gate](Images/Showcase/01-Spill.jpg)

*The showcase's upper trough spills over both banks.*

![The outer face of a wet bank, streaked with water, with a few drops falling from its joints](Images/Showcase/04-Drips.jpg)

*After the spill, the wet stone drips.*

The spilled water leaves the channel. **On Bank Spill** reports each spill, with its place and its litres: call **Add Water** on a lower body to keep that water in the scene.

Wet banks then drip and dry: the stone darkens, and clear drops of varied sizes fall from its joints. **Drying** sets the air temperature, the humidity and the wind. At an **Evaporation Scale** of 1 the puddles last for hours: raise it to dry the stones faster. **Get Bank Wetness** can darken your own stone material.

## Shape a fall

Leave **Follow Outlet**, **Match Channel Width** and **Flush Lip** on for a sheet that leaves a channel. For a narrower stream, turn off **Match Channel Width** and set **Sheet Width Cm**.

| Setting | Effect |
| --- | --- |
| **Rendering** | Layered, Curtain or Soft Curtain: see [Choose a sheet rendering](SaveAndRendering.md#choose-a-rendering-mode) |
| **Rivulet Threshold** | Flow per metre of width under which the sheet gathers into rivulets. 0 turns them off. |
| **Turbulence**, **Entrained Air** | How rough and how white the fall gets. Drops are white near the landing and clear further out. At an **Entrained Air** of 0, all are clear. |
| **Impact Breakup**, **Impact Relief** | How uneven the landing line is, and how high its foam rises |
| **Droplets** | The most drops drawn |
| **Foam Half Life** | How fast the foam fades once the water stops |
| **Wake Extension** | Stretches the foam downstream, for a surface that is not a RillFX one |

![The first fall torn into separate strands](Images/Showcase/02-Rivulets.jpg)

*As its flow drops, the first fall tears into rivulets.*

### Let a slow sheet cling to a wall

A slow sheet turns around the lip and runs down the wall below. Turn on **Wall** on the spout and describe the wall: its **Height Cm** and its lean. Your mesh must follow the same plane. **Clinging** tells which way the water goes.

![A thin film running down the wall below the first fall's lip, beside the ledge](Images/Showcase/03-Cling.jpg)

*At low flow, the first fall clings to the wall.*

The water in the channel behind the lip follows: it dips and turns toward each rivulet that leaves.

### Put a stone in a fall

- **A fixed stone:** click **Scan Fall Obstacles** on the spout, then check the volumes it adds to **Fall Obstacles**.
- **A moving stone:** call **Track Fall Obstacle** with the actor, a radius and a half height.

The sheet hugs the stone, runs over its front as a thin veil and closes again below it. The stone is drawn wet, then dries.

Fit the volume to the stone. A volume that is too large, or a large **Clearance Cm**, leaves a gap between the water and the stone. **Fall Contacts** counts the stones the water strikes. **Get Fall Wake** tells, for each one, where the sheet lets go and how far below the stone's centre it closes.

![A ledge crossing the first fall of the showcase during Simulate](Images/Editor/SimulateFall.jpg)

*In the showcase, a ledge slides through the first fall.*

**Limits:** up to four rounded volumes, apart from each other, in a falling sheet. Round jets and drops pass through them. No water collects on a ledge: put a basin there if it should.

### Make a tap or a drip

Use **Use Tap Preset** for a steady round jet and **Use Drip Preset** for single drops. The jet must be round and vertical. With **Form Drops** on, a weak flow turns into drops by itself.

![A round tap filling a stone washstand](Images/Showcase/07-Tap.jpg)

*The showcase's round tap.*

## Stones, feet and floating objects

- **A stone in a channel:** add an entry to **Obstacles** and choose its actor in **Follow**, or call **Track Obstacle**. With a **Half Height Cm** of 0, it blocks the whole depth. With more, water can pass over it. A stone that stands out of a current gets foam behind it.
- **A foot or a prop:** add a **RillFX Water Probe**. **On Water Impact** gives the position, the speed and the energy of each splash. A splash throws up a thin clear crown, whiter at its rim when the impact is hard. Set **Max Splashes** to 0 to draw your own.
- **A floating object:** turn on physics and the probe's **Apply Forces**. Use several probes for a long object.
- **A ripple:** call **Ripple**. It adds no water.

![A crown of clear water with an uneven rim, just after a stone strikes the pond](Images/Showcase/14-Splash.jpg)

*A 4 kg stone strikes the pond at 4 m/s.*

The buoyancy is that of a sphere. It is an approximation, not a hull. The ball in the showcase's spring is an example: select **Float** to see its settings.

## Read the water

| Node | What it gives |
| --- | --- |
| **Sample Water** | Height, depth, speed, foam and wetness at a point. It succeeds on dry ground too, so test the depth. |
| **Sample Jet** | The middle of the fall at a fraction of its flight, from 0 to 1. Test **Wet** as well as the return value. |
| **Sample Jet Lane** | One path across the width of a sheet |
| **On Contact Changed** | The first and the last water to land |

![An actor Blueprint: Begin Play sets a spout to Curtain, and each tick Sample Jet at 0.5 moves the actor to the sample's Centre](Images/Editor/JetMarkerGraph.png)

*An actor that follows the middle of a fall.*

**Add Water** takes litres per call: multiply a flow rate by the frame's duration.

### Use the water in your own materials

**Capture Flow Maps** returns the current, depth, foam and wetness of a channel as textures. **Export Flow Maps** writes them as PNG files under `Saved/RillFXMaps`, with a file that holds their scale. Import them as linear data, without sRGB and without block compression, and clamp them to the edge. The maps are a picture of one moment: do not capture them every frame.

## Choose the look

The water takes its colour from its depth and mirrors what stands around it. Give it a sky and surroundings to reflect.

On each actor, **Rendering → Appearance** offers **Limestone Spring**, **Forest Brook** and **After Rain**. For your own colours, call **Set Water Appearance**, then **Get Water Style**, edit it and pass it to **Set Water Style**. None of this changes the flow.

| Material | Use |
| --- | --- |
| `M_RillWater` | The default, with sharp reflections, under trees too |
| `M_RillWaterSoft` | Softer light, without direct reflections. It hardly tints a shallow bed |
| `M_RillShallow` | Thin water that blends into stones and gentle banks |

Call **Refresh Water Material** after you change a material in Blueprint.

### Give the water a strong colour

Set **Appearance** to **Custom**, then open **Custom Style**.

| Setting | Effect |
| --- | --- |
| **Filter Strength**, 1 by default | How strongly the water tints its bed. At 10, a pale bed is clearly tinted through 10 cm |
| **Cloudiness**, 1 by default | How much the water hides its bed. At 0 it is clear |

For a clear, strong colour, set **Cloudiness** to 0 and raise **Filter Strength**. Only `M_RillWater` tints a bed, and a dark bed stays dark.

### Mist

A strong, fast fall throws mist in Play. A tap or a low outlet makes none.

| Setting | Effect |
| --- | --- |
| **Draw Mist** | Turns it on or off |
| **Mist Amount** | How dense it is |
| **Mist Size Cm** | How wide its puffs are |
| **Mist Lifetime Seconds** | How long they hang |

**Mist Strength** shows, in Play, how much mist the landing makes, from 0 to 1.

![The second fall landing in the brook, with a soft cloud of mist around its foot](Images/Showcase/09-Curtain.jpg)

*Mist at the foot of the showcase's second fall.*

### Sunlight on the bed

In sunlight, shallow water draws moving lines of light on the floor under it. You need a directional light above the horizon and nothing else. The lines fade in deep or foamy water, and go out in the shade of a wall, a roof or a hill.

![Bright, winding lines of light on the floor of a stone trough, seen through shallow water](Images/Showcase/15-Sunlight.jpg)

*Sunlight on the bed of the showcase's middle trough.*

- **Caustics Amount** sets their strength. 0 draws none.
- **Caustics Range Cm** sets how far from the view they are drawn.
- They are decals. Turn off **Receives Decals** on a mesh that should not show them.
- What shades them needs collision, and its **Cast Shadow** on. Leaves often have no collision: place a **Trigger Volume** around them and add the tag `RillShade` to it.

### Sound

Every basin, channel and spout has a **Sound** component that makes its sound from the flow, with no recording. It fades when the water stops.

| Setting | Effect |
| --- | --- |
| **Loudness** | Volume of this water, 1 by default. The showcase map uses 0.5, since its many falls stand close together. |
| **Full Detail Range Cm** | Distance beyond which the sound gets simpler and cheaper |
| **Auto Activate** | Turn it off for silent water |
| **Attenuation**, **Sound Class** | The engine's own settings, to fit your mix |

## Check a level

Choose **Window → RillFX → Inspect loaded water** outside Play. The Message Log lists the problems. Click an actor's name to find it. The check changes nothing.

![The Message Log after Inspect loaded water: a summary line, then two channels reported as open ends](Images/Editor/InspectLog.png)

*Two channels end without a spout, which the check reports for information.*

It warns about falls that miss their receiver, walls in the way of a fall, frozen channels, sheets wider than their opening and conflicting settings. Refresh the preview of a spout after you move its receiver.

**Limits:** the check reads loaded levels and static collision only. Look yourself for thin or moving objects, and for levels that change during play.

## Play in multiplayer

Without a **RillFX Water Sync**, each machine runs its own water. With one, the server decides.

1. Place one **RillFX Water Sync** in the level that holds the water. Leave **Members** empty to take all the water of that level.
2. Make every change on the server: gates, outlets, flow rates, **Add Water**, **Divert Water** and **Restore Water**. Each one reaches the clients. The same call on a client does nothing.
3. To let a player work a gate, send a **Run on Server** event from an actor that player owns.
4. Test with **Play As Listen Server** and two players.

A client that joins receives the running water, then catches up within a few seconds. **On Water Synced** fires when the water is in place, and **Snapshot Progress** tells how far the transfer is. If something fails, read **Last Reason**.

For a circuit you spawn during play, call **Set Members** on the server and on every client, with the same keys and the same generation number.

| Setting | Effect |
| --- | --- |
| **Resync Seconds** | Sends the server's water again at this interval. 0, the default, never does. |
| **Snapshot Kilobytes Per Second** | The most each client's connection gives to the water, 64 kB/s by default |
| **Resync** | Sends the server's water again now |

**Limits**

- Each machine computes its own volumes. They stay close to the server's, not equal. Read on the server any value that decides something in your game.
- Splashes, ripples, spray, mist and sound stay local. Moving stones are yours to replicate.
- **Reset Flow**, **Reset Basin** and **Bake Flow** are not sent. Call them on the server, then call **Resync**.
- **Resync** also carries these properties when you set them on the server: the inflow of a body, a channel's outlet opening and closed state, its inner gate and its bank crests, the gate and drain of a basin, and the flow, exit speed, drop, angles and wall of a spout.
- Set any other property yourself, to the same value on every machine. **Resync** does not carry **Inlet Speed Cm S** or **Manning Roughness**, for example: clients left with another value would run another current.
- The circuit must have the same shape, sills, outlet widths and links on every machine.
- A gate that opens for a fraction of a second may pass a different volume on a client. To move an exact amount, call **Add Water** or **Divert Water**.

[Multiplayer results](Validation.md#multiplayer) gives the differences and the bandwidth measured.

## Follow the player's graphics settings

The water follows the engine's **Effects** quality, `sg.EffectsQuality`, live in Play.

| Level | What is drawn |
| --- | --- |
| Low | The simplest falls, few surface updates, few drops, no mist, no light on the bed |
| Medium | Simpler falls, fewer surface updates, fewer drops and less mist |
| High | Falls at their own detail, somewhat fewer drops and less mist |
| Epic and Cinematic | Everything each actor asks for |

The flow, the volumes and the events are the same at every level. To choose the water's level yourself, set the console variable `RillFX.Quality` from 0 to 3. At -1, it follows the engine. To keep the best level in a project, add this to `Config/DefaultEngine.ini`:

```ini
[SystemSettings]
RillFX.Quality=3
```

## Let far water sleep

By default, RillFX computes all the water of a level in every frame, wherever the player is. In a large level, let the water far from the player sleep. It then costs next to nothing, keeps its last state, stays visible, and goes on from there when the player comes back.

Set one distance for the whole project, in cm, in `Config/DefaultEngine.ini`:

```ini
[SystemSettings]
RillFX.SleepDistance=4000
```

Or set **Sleep Distance Cm** on an actor. It replaces the project's distance for that actor. 0, the default, follows the project.

| Distance to the nearest view | What the water does |
| --- | --- |
| Less than half | Computed and drawn in every frame |
| From half | Drawn 20 times a second |
| From three quarters | Computed and drawn 15 times a second |
| Beyond the distance | Sleeps, once it has held steady for 6 seconds, or 18 and more where it has strong waves, all along its channels and its jets |

Each slower rate begins a tenth farther than it ends, so water at the edge does not switch back and forth.

- Bodies and spouts linked together sleep and wake as one, by the one nearest to a view.
- To keep a circuit awake, turn on **Stay Awake** on one of its actors.
- A call wakes the circuit it changes: a gate, an outlet, a flow rate, **Add Water**, **Impact Water**, **Restore Water**. So does moving one of its actors, or a marker its jet follows. To wake it yourself, for a cutscene for example, call **Wake** with a number of seconds.
- **Asleep**, under **Statistics**, tells whether the water sleeps.
- In multiplayer, the server takes the views of all the players, and the clients' water sleeps and wakes with the server's.

**Limits**

- Time does not pass for sleeping water. A basin that sleeps half full is still half full an hour later. Water the game counts on must stay awake.
- Water that keeps changing never sleeps: a basin that fills or drains, a gate a Blueprint keeps moving, water added in every frame. It runs 15 times a second.
- A property set directly, such as **Inflow Litres Per Second**, takes effect once the water wakes. Call **Wake** after it.
- **Divert Water** takes nothing between two channels that both sleep.
- An object that floats on sleeping water, or falls into it, does not wake it and makes no wave. **On Water Impact** is still called. A stone that moves in it counts once the water wakes.
- For water that a scene capture films, turn on **Stay Awake**. Only the players' views are sure to count.
- With no **RillFX Water Sync**, each machine sleeps by its own player.
- In multiplayer, the server knows a remote player's view from the camera updates a **Character** sends, and from the place of their pawn. It can learn them a second late or more, so leave room in the distance for a player who moves fast. If your players look far from their pawn without a **Character**, keep that water awake.
- When a level starts, far water stays awake until it has settled. [Start from settled water](#start-from-settled-water) to avoid it.

## Start from settled water

A level starts with every bed at its **Initial Depth Cm**, and the water can take minutes to settle. Keep the settled water with the level: each start then goes on from there, also in a packaged game, and far water sleeps at once.

1. Start **Play** and wait until the water has settled.
2. To keep some circuits only, select an actor of each. With no water selected, all of it is kept.
3. Choose **Window → RillFX → Keep this water as the start**. The Message Log tells whether each circuit had settled. If not, keep it again later.
4. Stop, then save the level.

If you later move a kept actor, or change its bed, its links or a setting its water depends on, its circuit starts from its settings again. A warning in the Output Log names the actor and what changed. You can change the look, the mist and the sleep distance freely.

- **Forget the water kept as the start**, in the same menu, goes back to the settings.
- Editor scripts can call `unreal.RillFXStartTools.keep_water_as_start([])` during Play, and `forget_water_kept_as_start([])`. Pass an actor of each circuit, or an empty list for all the water.
- The command refuses water changed by a call since Play began, such as a gate, and actors spawned in Play.
- If your game restores or resets a circuit on **BeginPlay**, its own water is used.
- A copied actor has no kept water. Keep it again.
- In multiplayer, the server's water is used.

## Bake water into static meshes

Background water that never changes needs no simulation. A bake saves it as a static mesh whose material still moves.

1. Start **Play** and wait until the water looks right.
2. Press **Shift+F1**, then select the water in the **Outliner**. Select a whole circuit at once.
3. Choose **Window → RillFX → Bake to static mesh and replace**.
4. Stop, then save the level and the new assets in `/Game/RillFX/Baked`.

![The first fall twice, running on the left and baked on the right](Images/Showcase/16-Baked.jpg)

*The showcase's first fall, running and baked.*

**Bake to static mesh and hide the source** keeps the actor, hidden and still flowing. Both can be undone. The **RillFX** log lists the assets, and the actors that still used the replaced water.

**Limits**

- Baked water reacts to nothing, feeds nothing and makes no sound. Nothing floats on it: remove floating objects, or turn off their physics.
- It has no single drops, so a dripping tap cannot be baked.
- Its sunlight on the bed keeps the sun's direction and the shade. Bake again if you turn the sun, move what shades the water or raise the actor.
- It uses the plugin's materials. Keep the plugin's content, or duplicate them.
- It does not follow the graphics quality. Bake at the quality you want.

To keep an actor but stop its simulation, use **Bake Flow** on a channel with its own supply. A frozen channel takes no more water and feeds no fall. **Reset Flow** starts it again.

## Use RillFX with your own water

- **RillFX computes the flow, you draw a surface.** Turn off **Render Surface** on the body and follow its level.
- **Your game computes the flow, RillFX draws the fall.** Leave **Upstream** and **Receiver** empty. Call **Drive Visual Flow** with two points and a flow rate, or turn on **Follow Markers**. **Spawn RillFX Visual Flow** creates such a fall during play.

RillFX does not connect to Epic Water by itself.

## Cost

Read **Last Update Ms** on each actor for its time on the game thread. On a channel, **Simulation Debt Seconds** must stay near zero: if it grows, the channel has too many cells for this machine.

The water of a frame is drawn once every water actor has ticked. A Blueprint reads what that works out, such as **Last Update Ms**, **Caustics Strength** or **Mist Puffs**, a frame later, unless its **Tick Group** is **Post Update Work**. Volumes, flows and contacts are ready as soon as the water has ticked.

To lower the cost, in this order:

1. Bake the water that never changes.
2. In a large level, [let far water sleep](#let-far-water-sleep).
3. Lower **Length Cells** and **Width Cells** on distant channels.
4. Set **Jet Detail** to **Automatic** on falls, and **Full Detail Range Cm** to fit their size.
5. Set **Surface Updates Per Second** on calm water.
6. Hide water that nobody sees. It keeps flowing, but is no longer drawn.

Large sheets in front of the camera cost the most on the graphics card. [Tests and compatibility](Validation.md#performance-on-the-reference-machine) gives measured times and shows how to measure your own scene.

## Limits

- The water has one height at each point: no currents above and below a hanging rock, no breaking waves, no pipes under pressure.
- Water that leaves over a bank does not flood the ground beyond it.
- Use one channel for each level, with a spout between them.
- Keep several cells across the narrowest part of a stream.
- Very thin water on a steep slope runs slower and deeper than it should unless the cells are small.

[Model and literature](Research.md) explains why.
