# Tests and compatibility

This page gives the tested versions, what the tests check, and what the water costs on one machine. The figures were recorded in December 2026 with the code of RillFX 1.0.0, unless a line says otherwise.

## Tested configurations

Windows x64 is the only supported platform. Linux, macOS, consoles and mobile were neither built nor tested.

| Engine, on Windows x64 | What was tested |
| --- | --- |
| Unreal Engine 5.7.4 | The package in a Blueprint-only project, and the full test suite in the author's test project |
| Unreal Engine 5.8.4 | The package in a Blueprint-only project, and the simulation checks. With the earlier version 0.1.3, a packaged Development game with save and restore. |
| Unreal Engine 5.9.0 | The same as 5.8.4 |

On each engine, the package was built with the editor and game targets, then loaded in a new project with no C++ code. There it passed the plugin's own checks, listed under [Run the tests yourself](#run-the-tests-yourself).

## Headline results

| Question | Result |
| --- | --- |
| Is water lost or created? | Over ten seconds of a circuit holding about 2,450 L, the books balance within 0.0000003 L at 30, 60 and 120 frames per second. |
| Does the flow depend on the graphics quality? | No. In a test circuit, volumes, landings and drops are identical at the four levels. |
| Does a saved circuit come back the same? | Yes. A capture taken right after a restore is identical to the saved one, gates in motion included. |
| Do the plugin's features work on each engine? | Yes. The showcase test passes on 5.7, 5.8 and 5.9. |
| Do clients follow the server? | Yes. The whole showcase circuit stayed within 5 L of the server's, out of about 4,300 L, and within 8 L while a client waited for lost packets. |
| Does a sheet cut through a stone? | No, at every jet detail, in the stone test on 5.7, 5.8 and 5.9. |
| Does baked water look like running water? | In eight views, a baked picture is closer to the running water than that water is to itself half a second later. |

## The flow against known solutions

These tests run the water model alone, against published solutions and formulas.

| Case | Result |
| --- | --- |
| Still water over an uneven floor | Stays still |
| Dam break on a dry floor | 2.6 % mean depth error with 96 cells, 1.1 % with 384 |
| Calm flow over a bump | Depth within 0.06 % on average and 0.5 % at most |
| Flow under a gate | Within 0.01 % of the orifice formula |
| Hydraulic jump | Depth after the jump within 1.3 % of theory |
| Fast water at an open end | The last cell keeps the depth and speed of those before it within 0.1 % |
| Overflow of a bank | Water stands 2.7 % higher over the crest than theory gives |
| Outlet against the ISO 4374 weir standard | From 2.6 % above to 2.9 % below the standard, for heads of 6.8 to 11.9 cm |
| Water turning in a round bowl | Turns too little: its centre circles at 0.31 m in place of 0.5 m after three turns, on a grid of 100 × 100 |
| Thin water on a steep slope | Too deep and too slow: 2 % off on a 5 % slope with 1 cm cells, but 89 % on an 18 % slope with 10 cm cells |

The last two lines are real weaknesses. Small cells help. Garden outlets often run shallower than the ISO standard covers, so no error is known there.

## The showcase map

The showcase test plays the included map for 56 seconds and watches every feature: the gates move, both banks spill and drip, the first fall tears and clings, the ledge splits it, the jump forms, the pond drowns the brook's outlet, the mist comes and goes, sunlight falls on the beds, a ball splashes into the spring and floats, and the circuit is saved and restored.

| Engine, package in a Blueprint-only project | Spilled over the banks | Drops from the banks | Into the flume |
| --- | ---: | ---: | ---: |
| UE 5.7.4 | 307.2 L | 235 | 384.5 L |
| UE 5.8.4 | 307.2 L | 235 | 384.2 L |
| UE 5.9.0 | 307.6 L | 234 | 384.3 L |

The runs differ slightly because each one advances by its own frames.

![The showcase circuit from above: the spring basin, the round tap, the stepped troughs and their falls](Images/Showcase/12-Circuit.jpg)

*The showcase map, photographed by the tests.*

## Multiplayer

The multiplayer test plays the showcase on a server with two clients at 20 and 15 frames per second. Every packet is delayed by 30 to 50 ms and one in a hundred is lost. The second client joins while the water runs.

| Engine, package in a Blueprint-only project | Largest gap, whole circuit | Largest gap, brook and pond | Gates | Time to catch up after joining |
| --- | ---: | ---: | ---: | ---: |
| UE 5.7.4 | 4.0 L | 6.3 L | 0.0 % | 5.2 and 4.6 s |
| UE 5.8.4 | 3.5 L | 5.1 L | 0.0 % | 5.6 and 5.6 s |
| UE 5.9.0 | 3.6 L | 5.2 L | 0.0 % | 5.3 and 4.8 s |

An earlier series reached 13.8 L in the brook and the pond.

The test now also loses, on purpose, the packets that carry two pours of water, for 0.1 or 0.3 s. In six sessions on the three engines, with a listen and a dedicated server, that water landed whole on each client within 0.7 s. Until then the whole circuit was at most 7.2 L off.

For each client, the water took about 2.5 kB/s between snapshots. A snapshot of the showcase is 150 to 195 kB, sent in about 3 seconds at the default limit when a client joins. It takes about 4 ms of game thread on the server and 4 to 11 ms on the client.

Not tested: machines on a real network, packaged clients, more than two clients, replays and streamed levels. With the engine's experimental Iris replication, only two of four sessions passed.

## Other checks

| Test | What it checks |
| --- | --- |
| Steep channels | On a slope of 45° the water is drawn and sampled along the bed, a gate stands on it, and a pool on the same slope lies level. |
| Water carried uphill | On a slope of 17° the water climbs as deep and as fast as it runs down, and all of it comes out at the top. A ball that floats and one that rolls on the bed are carried up. |
| Side intake | The branch receives exactly what the stream gives: 12 L after five seconds of opening, closing and reopening. |
| Save and restore | A damaged, cut or mismatched save is refused, and the water stays as it was. |
| Far water asleep | In a level of 40 actors, with 37 asleep, the water costs what the three near the view cost. It wakes with no jump, and its volume stays within 0.05 %. |
| Far water asleep, multiplayer | The water sleeps and wakes on both clients as on the server, a client that joins meanwhile included. |
| Sound | Each body sounds from the place of its water, and falls silent once the water stops. |
| Editor menu | The presets are placed, and can be undone. |
| Bake | Baked meshes match the water at that moment, and a bake can be undone. |
| Sunlight on the bed | The lines move, stay off dry floor, stop at a closed gate and go out in the shade of a wall. |
| Sheet renderings | Eighteen takes filmed in sun and shade, from three views, watched for jumps, gaps and flicker. The defects they showed were then fixed. |

The rendering checks of the showcase pass at the four qualities. In each of the 609 frames where the moving ledge strikes the first fall, the sheet opens around it.

## Run the tests yourself

The plugin holds its own tests. Close the editor and run one from PowerShell, with your own paths:

```powershell
& "C:\UE_5.8\Engine\Binaries\Win64\UnrealEditor-Cmd.exe" "C:\YourProject\YourProject.uproject" -nullrhi "-ExecCmds=Automation RunTests RillFX.Examples.Showcase" "-TestExit=Automation Test Queue Empty"
```

| Test name | Subject |
| --- | --- |
| `RillFX.Examples.Showcase` | The showcase map |
| `RillFX.Examples.Multiplayer` | A server and two clients |
| `RillFX.Examples.NetworkSleep` | Water asleep far from the players of a server and two clients |
| `RillFX.Editor.WindowMenu` | The presets of the menu |
| `RillFX.Editor.Bake` | Baking to static meshes |
| `RillFX.Editor.StartWater` | A level that starts from settled water |
| `RillFX.Editor.Sound` | The sound, which needs an audio device |

The log names each test and its result.

## Performance on the reference machine

One machine was measured, so these figures are a point of comparison, not a minimum configuration.

| Reference machine | |
| --- | --- |
| Processor | Intel Core i5-12600KF |
| Graphics | NVIDIA GeForce RTX 5060 Ti |
| Memory | 32 GB |
| System | Windows 11 Pro |
| Rendering | D3D12, 1920 × 1080, Epic scalability, TSR, no dynamic global illumination, virtual shadow maps off |
| Build | Development editor binary in game mode, Unreal Engine 5.7.4 |

### The showcase map

Three basins, four channels and seven falls at full detail. Median times:

| Measure | Time |
| --- | ---: |
| Whole frame | 7.87 ms |
| GPU frame | 3.91 ms |
| GPU frame with the water hidden | 3.06 ms |
| Water on the game thread | 5.99 ms |

The frame waits for the game thread, where the falls and the channels take most of the water's time.

### Each graphics quality

Two basins, three channels and four falls. The second GPU figure is taken in front of a fall that fills much of the screen.

| Quality | Water on the game thread, mean | Water on the GPU, wide view | Water on the GPU, near a fall |
| --- | ---: | ---: | ---: |
| Low | 2.92 ms | 0.34 ms | 0.53 ms |
| Medium | 3.50 ms | 0.41 ms | 0.71 ms |
| High | 4.81 ms | 0.51 ms | 0.88 ms |
| Epic | 4.88 ms | 0.52 ms | 0.94 ms |

The second table was measured before sunlight on the bed and the clearer water were added. From Medium up, the sunlight adds about 0.2 ms on the game thread, 0.05 ms of which goes into looking for its shade. At Epic, the water now takes 0.73 ms on the GPU in the wide view and 1.30 ms near a fall.

### What drives the cost

- **Cells.** A single straight channel took 0.22 ms per frame with 504 cells and 1.04 ms with 3,072, on Unreal Engine 5.8.4.
- **Falls drawn at full detail.** Hidden water keeps flowing, at half the cost or less.
- **Screen coverage.** Large translucent sheets cost the most on the GPU, above all when they overlap.
- **Sound.** Eight voices took about 1 % of one processor core.

Baked water takes no game-thread time. The GPU still draws it.

## Measure your own scene

1. Play your level in a **Standalone Game** or a packaged Development build, at your target resolution. Let the water run for ten seconds.
2. Type `stat unit` in the console. Note **Game** and **GPU**.
3. Hide the water actors, for example with a test key that calls **Set Actor Hidden In Game**, and note them again. The difference is the cost of drawing the water. The simulation still runs.
4. Read **Last Update Ms** on each water actor to find the most expensive one, and **Simulation Debt Seconds** on each channel. It must stay near zero.
5. For more detail, record a CPU trace in Unreal Insights and look for `RillFX_Channel`, `RillFX_Basin` and `RillFX_Spout`, which move the water, and for `RillFX_Draw`, which draws it, with a `RillFX_Fill` and a `RillFX_Upload` for each actor.

Repeat the measurement three times and keep the median: times on the reference machine changed by up to a quarter from one session to another. The [Guide](Guide.md#cost) lists what to change first.

## Limits of this evidence

- The times come from one machine and two scenes. Your lighting, resolution and number of translucent surfaces change them.
- The multiplayer test runs every machine in one editor, on one computer.
- The pictures were judged by eye and by pixel comparison, not against filmed water.
- No frame rate is promised. No other product was installed, timed or filmed beside RillFX.
