# Feed a second channel without C++

**BP_RillSideIntake** draws water from one channel and gives it to another, for a runnel that takes part of a brook's flow. Its position is the point where the water is drawn.

## Set it up

1. Turn on **Show Plugin Content** in the Content Browser and open **RillFX Content → Examples**. To change the graph, duplicate **BP_RillSideIntake** into your own content first.
2. Place two **RillFX Channel** actors, here **Stream** and **Branch**. Put the start of the branch beside the stream, slightly below its surface.
3. On **Stream**, set an inflow of 12 L/s and an initial depth of 12 cm. On **Branch**, set both to zero.
4. Place the intake between the banks of the stream, away from stones, and fill in its settings:

| Setting | Try | Effect |
| --- | --- | --- |
| Source Channel | Stream | Channel that gives the water |
| Branch Channel | Branch | Channel that receives it |
| Litres Per Second | 4 | Most water drawn. 0 closes the intake. |
| Reserve Depth Cm | 0.2 | Depth left in the stream where the water is drawn |

5. Press **Play** and watch **Stored Litres** grow on the branch. Change **Litres Per Second** during play to close and reopen the intake.

![Details of the Side intake actor: Source Channel Brook, Branch Channel Flume, Litres Per Second 8 and Reserve Depth Cm 0.2](Images/Editor/SideIntake.png)

*The showcase's side intake draws 8 L/s from the brook into the flume.*

## Read the graph

On each tick, the graph checks both channels, multiplies the flow rate by the frame's duration and calls **Divert Water** on the source channel.

![The BP_RillSideIntake event graph: two Is Valid checks, the intake and delivery locations, and Divert Water](Images/Editor/SideIntakeGraph.png)

*The graph ends in **Divert Water**.*

**Divert Water** returns the litres it moved, which can be fewer than asked when the stream runs low. It has already taken and delivered them: do not call **Add Water** as well.

To call it from your own Blueprint, give it the two world positions, a radius for each and the most litres to move. Call it once per frame, from one place.

## If nothing flows

- Check that the two references name different channels, in the same world.
- Move the intake to a wet part of the stream, away from stones and banks.
- Check that the reserve is less than the depth there.
- Check that both channels run, and are not frozen.

## Limits

- The water moves one way and at once. For a visible fall with its own flight, use a **RillFX Spout**.
- The flow does not follow the water levels by itself. Read them with **Sample Water** and compute the rate for a real sill.
- The actor does not cut the terrain. Shape the junction with the channels' spline points.
- In multiplayer, turn off **Net Load on Client** on the intake: only the server moves the water.
- A [saved circuit](SaveAndRendering.md) must hold both channels. Your game saves the intake's own settings.
