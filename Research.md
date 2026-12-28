# Model and literature

This page explains what RillFX simulates, what it only draws, the published work it relies on, and where it stops being right.

## Two kinds of water

RillFX separates the water that counts from the water that shows.

- **The simulation** decides how many litres are in each body, how they move, when they leave and when they land. Meters, events, gates and saves read it. It is the same at every graphics quality.
- **The drawing** adds what a simulation of this size cannot resolve: folds, foam, spray, mist, glints and sound. It follows the simulation but never changes a volume.

So a splash can look different from one run to the next, while the litres stay right.

## Basins

A basin has a floor area and one mean level. Water leaves over its crest as over a broad-crested weir, a well-known case of hydraulics where the flow depends only on the height of water above the crest ([Environment Agency design guide](https://assets.publishing.service.gov.uk/media/60549a9d8fa8f545dca2c579/FDG_chapter_7_-_Hydraulic_analysis_and_design.pdf#page=19), [ISO 4374](https://law.resource.org/pub/in/bis/S14/is.13084.1991.pdf)).

Ripples are a separate layer on top of the level. They travel, reflect from the walls and fade, and they add no water.

![The spring basin pouring through its outlet into the upper trough](Images/Showcase/05-Basin-outlet.jpg)

*The showcase's spring pours over its outlet.*

## Channels

A channel solves the shallow-water equations of Saint-Venant on a grid laid along its spline. Each cell holds one depth, one velocity and an amount of foam. The method conserves volume and keeps still water still over an uneven floor ([Audusse and colleagues](https://www.math.ntnu.no/conservation/2003/044.html)). Friction with the floor follows Manning's formula.

Stones and gates change the space left to the water. The current divides around a stone, backs up behind it and speeds up beside it.

- **Gates.** A sliding gate closes part of the width. An undershot gate lets the water out from below, as an orifice does, and slows down when the water downstream rises over the jet.
- **Hydraulic jumps.** Where fast, shallow water meets slow, deep water, the simulation raises the level by itself. RillFX finds the place and draws a roller there ([Hager and colleagues](https://doi.org/10.1080/00221689009499048), [Chanson](https://doi.org/10.1016/j.euromechflu.2008.06.004)).
- **Drowned outlets.** When the water below rises over a crest, the flow drops, then stops ([Zachoval and colleagues](https://doi.org/10.2478/johh-2019-0022)).
- **Open ends.** Slow water leaves as over a crest. Water faster than its own waves runs off at its own depth and speed.
- **Banks.** Water above a bank's crest leaves as over a weir, and is counted.
- **Flow Uphill.** This option breaks gravity on purpose. The water is solved on a bed whose climbs are turned into falls, then drawn on the real one. It keeps the depth, speed and volume of an ordinary stream.

![The hydraulic jump in the flume, downstream of the undershot gate](Images/Showcase/08-Jump.jpg)

*A hydraulic jump in the showcase, below the undershot gate.*

## Side intakes

An intake moves a volume from one channel to another at the rate you ask for, within what the source can give. It is a transfer, not a hydraulic side weir. For a rate that follows the water level, start from the [US Bureau of Reclamation's weir relations](https://www.usbr.gov/tsc/techreferences/mands/wmm/chap02_09.html).

## Falls

A grid with one height per cell cannot hold water above water, so each fall is a separate object ([Chentanez and Müller](https://matthias-research.github.io/pages/publications/hfFluid.pdf) describe the same problem). Water leaves the lip, follows a ballistic path and lands after its real flight time. The sheet thins as it speeds up. What is in the air stays counted.

- **Rivulets.** Little water over a wide lip gathers into threads, as [falling films](https://research.rug.nl/en/publications/flow-pattern-and-break-up-of-liquid-film-in-single-channel-fallin/) do. The point where this starts is a setting, not a measured value.
- **Clinging.** Slow water turns around the lip and runs down the wall: the teapot effect. Whether it clings depends on its speed, its thickness, the roundness of the edge and how well the wall gets wet ([Duez and colleagues](https://arxiv.org/abs/0910.3306)). It takes less water to come back to the wall than to leave it ([Kistler and Scriven](https://doi.org/10.1017/S0022112094004027)).
- **Stones.** A rounded stone splits the sheet, which closes again below it. The water keeps its flight time, and nothing collects on the stone.
- **Drips.** A slow tap lets go of drops whose size follows from surface tension ([IAPWS](https://iapws.org/public/documents/CH-L9/Surf-H2O-2014.pdf#page=3), [a review of the drop-volume method](https://theses.gla.ac.uk/72682/1/10646956.pdf#page=92)).

![The first fall torn into separate strands](Images/Showcase/02-Rivulets.jpg)

*Rivulets in the showcase's first fall.*

## Wet banks

After a spill, the water left on a bank drains as a thin film, drips from the edge and stays in puddles. It dries at a rate set by the air's temperature, its humidity and the wind, after Penman's work on evaporation from open water (*Natural evaporation from open water, bare soil and grass*, 1948). Sun is not taken into account.

## Objects in the water

The probe treats an object as a sphere: [buoyancy](https://openstax.org/books/college-physics/pages/11-7-archimedes-principle) from the part under water, and [drag](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/) from its speed relative to the current. The energy of an impact sets the size of its splash.

## Foam, spray and mist

Studies of [air entrained by falling jets](https://www.mdpi.com/2073-4441/12/6/1773), [the water inside falling sheets](https://www.mdpi.com/2073-4441/13/11/1593) and [rough jets that strike a pool](https://arxiv.org/abs/2411.05426) guided the look: a clear core that whitens as it falls, and more air where it lands harder. On a steep chute, water starts clear and whitens where the turbulence of the bed reaches its surface, with more air on a steeper slope ([Chanson](https://staff.civil.uq.edu.au/h.chanson/self_aer.html)). RillFX follows that pattern.

RillFX does not compute the amount of air. The strength of the foam, spray and mist is an artistic choice, which you can adjust.

The surface moves with the flow by the method shown for [the water of Portal 2](https://www.gamedevs.org/uploads/water-flow-in-portal2.pdf).

## Light on the bed

Ripples bend sunlight and focus it into bright lines on the floor. RillFX draws those lines from the depth, the foam, the current and the direction of the sun, and puts them out where a ray from the water toward the sun is stopped. The ripples that focus the light are finer than the simulation's cells, so their pattern is invented. The result is made to look right, not to measure light.

## Sound

Most of the sound of running water comes from bubbles, which ring at a pitch set by their size ([Minnaert](https://doi.org/10.1080/14786443309462277), [Van den Doel](https://doi.org/10.1145/1101530.1101554)). RillFX plays noise and bubbles whose loudness follows the power of the water. The balance was set by choice, not fitted to recordings.

## Limits

**What the model cannot hold**

- Two layers of water at one place: a current above and below a hanging rock, a breaking wave or a whirlpool.
- Water under pressure, as in a full pipe.
- Water that floods the ground beyond the banks. It leaves the simulation.
- Water that flows back up from one channel into another.
- Long rivers, lakes and seas.

**Where it is less exact**

- **Steep slopes.** Thin water on a steep slope runs too deep and too slow when the cells are large against its depth ([Delestre and colleagues](https://doi.org/10.1016/j.crma.2012.08.004)).
- **Tight bends.** The grid is computed as if the channel were straight, so the water does not climb the outer bank.
- **Swirling water.** The method damps it.
- **Weirs.** The outlets are ideal ones. The shape of a real crest changes the flow by a few percent, and by more under a few centimetres of water.
- **Low gates.** Under a gap of a few centimetres, a real gate passes a slightly different flow.
- **Banks along a current.** The overflow is that of a still pool.

**What is not calibrated**

The amount of foam, spray, mist, light and sound, the start of the rivulets, and the wall's hold on a slow sheet were set by eye or by choice. Do not use RillFX to design a real structure.

[Tests and compatibility](Validation.md) gives the measured errors, from the reference cases of [SWASHES](https://doi.org/10.1002/fld.3741) among others.
