# Save the water and choose a sheet rendering

## Save and restore a circuit

A **Rill Water Snapshot** holds the running water: volumes, currents, moving gates, water in the air and wet banks. It goes into your own save object.

### Capture

1. Add a variable of type **Rill Water Snapshot** to your save class. A project without one can use **Rill FX Save Game**, which already has it.
2. Build a **Map** of string keys to **Rill FX Water Actor** references. Add every basin, channel and spout linked together, under keys that never change, such as `source`, `fall` and `channel`.
3. Call **Capture Water** with an identifier for the circuit, such as `mill.v1`, the map and the variable.
4. If it returns true, call **Save Game to Slot**. If not, read **Reason** and keep the previous save.

### Restore

1. Call **Load Game from Slot**. Recreate the water actors and their links, and put your stones and other moving objects back.
2. Once **BeginPlay** has run on every member, call **Restore Water** once with the same map and identifier.
3. If it returns false, read **Reason**. The water is left as it was.

![Details of the Water checkpoint actor: Circuit Id, Members with 14 elements, Save After Seconds and Restore After Seconds](Images/Editor/Checkpoint.png)

*The showcase's **BP_RillWaterCheckpoint** saves its circuit and restores it.*

![The BP_RillWaterCheckpoint event graph: a delay, Capture Water, a second delay, then Restore Water](Images/Editor/CheckpointGraph.png)

*Its graph: **Capture Water**, then **Restore Water**.*

### Who saves what

| Data | Saved by |
| --- | --- |
| Volumes, currents, gates in motion, water in the air, drops, foam and wet banks | The snapshot |
| Moving stones, your gate meshes, puzzle progress and timers | Your game |
| Spray, mist and the wet look of a stone in a fall | Nobody: they form again |

Do not pour back water that was in the air: the snapshot already holds it.

### Limits

- Change the identifier when you change the circuit's shape, settings or rules. The restore checks the links and the geometry, but cannot see every change.
- A circuit holds 1 to 256 actors and at most 64 MiB. **Snapshot Size** gives its size.
- The snapshot detects accidental damage, not tampering. Load files you trust.
- A snapshot made by an older plugin version may be refused. Decide what your game does then, for example starting from the level's settings.
- In multiplayer, save and restore on the server: see [Play in multiplayer](Guide.md#play-in-multiplayer).

## Choose a rendering mode

Set **Rendering** on a sheet, or call **Set Spout Rendering** during play. It works with the plugin's own water material. Round jets keep their own look.

| Mode | Best for | Watch for |
| --- | --- | --- |
| **Layered**, the default | Strong falls, shade, and cameras close to the edge of the sheet. The whitest and foamiest. | Heavy for a thin, clear fall |
| **Curtain** | A film that refracts what lies behind it | Looks milky in sunlight |
| **Soft Curtain** | A thin, clear fall in sunlight | Looks flat from the side |

![The showcase's second fall three times from one camera: Layered, Curtain and Soft Curtain](Images/Editor/SheetModes.jpg)

*The same fall in **Layered**, **Curtain** and **Soft Curtain**.*

The mode changes the drawing only: the same litres land at the same time. Compare modes with the same camera and light, in motion.

![Details of the First fall spout with Rendering set to Layered](Images/Editor/Spout.png)

*The **Rendering** setting of a spout.*

[Choose the look](Guide.md#choose-the-look) covers the materials and colours of every water actor.
