---
source_id: project:aztec-control-system
title: Aztec semi-autonomous control system
era: aerospace
status: archived
year: 2000
role: Author (undergraduate thesis, University of Virginia)
summary: My undergraduate thesis. Control algorithms, flight hardware and software that let the UVA solar airship Aztec take a pilot's commands for position and attitude and fly them itself.
---

Flying the [UVA Solar Airship](/projects/uva-solar-airship/) Dunkin took two people with two radio transmitters, one on the fins and one on the motors, and it was still hard to fly straight. For Aztec, my undergraduate thesis was the step between that and the team's goal of autonomous flight: a semi-autonomous control system that accepts a pilot's commands, such as a location and an attitude, and carries them out on the flying airship.

The paper covers three pieces. The control algorithms are PID controllers built on a model of Aztec's forces and moments from its three thrusters, with the side motors independently throttled and vectored, and the fins taking over at higher speeds where they actually have authority. The flight hardware is a PC/104 embedded computer (donated by ZF Microsystems) with a stack of modules: a GPS receiver good to about ±10 meters, an attitude sensor for roll, pitch and yaw, pressure sensors, a servo controller, and a Freewave radio modem that sent telemetry at 115.2 kbps over a range of up to 20 miles. The software, which we called the Brain, is modular C++ so the hardware and flight goals could change without starting over.

When I wrote it up, the system was in flight testing at our hangar in Charlottesville. The next phase, Sunjammer, was to take the pilot out of the loop entirely.

- [Development of a Semi-Autonomous Control System for the UVA Solar Airship Aztec](/assets/files/Turner%20-%20Development%20of%20a%20Semi-Autonomous%20Control%20System%20for%20the%20UVA%20Solar%20Airship%20Aztec.pdf) (PDF, 11 pages)
