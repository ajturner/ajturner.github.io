---
source_id: project:aztec-control-system
title: Aztec semi-autonomous control system
era: aerospace
status: archived
year: 2000
role: Author (undergraduate thesis, University of Virginia; advisor Dr. Carl Knospe)
summary: My undergraduate thesis. Control algorithms, flight hardware and software that let the UVA solar airship Aztec take a pilot's commands for position and attitude and fly them itself.
---

Flying the [UVA Solar Airship](/projects/uva-solar-airship/) Dunkin took two people with two radio transmitters, one on the fins and one on the motors, and it was still hard to fly straight. For Aztec, my undergraduate thesis was the step between that and the team's goal of autonomous flight: a semi-autonomous control system that accepts a pilot's commands, such as a location and an attitude, and carries them out on the flying airship.

The work was funded by a Raven Society fellowship, with Dr. Carl Knospe as my advisor and help from Dr. Pradip Sheth on the hard problems. I started the software plan in November 1999, written to the IEEE standard for project plans so it could double as a training manual for whoever came after me.

The paper covers three pieces. The control algorithms plan a trapezoid of speed for each leg (accelerate, cruise, decelerate), turn the ship to face the next waypoint before it moves, and close the loop with a PID controller on yaw and PI controllers on speed. The tricky part was mapping the forces the controller wanted onto six actuators, the thrust and angle of each of three motors, with only three equations to solve. I pinned down the extra freedom with flight rules we had first tried on Inca, a quarter-scale model, and solved the rest with a few Newton-Raphson iterations seeded from a lookup table. The fins take over at higher speeds where they actually have authority. The flight hardware is a PC/104 embedded computer (donated by ZF Microsystems, a Pentium 180 with 32 MB of RAM running a stripped-down Linux) with a stack of modules: a GPS receiver good to about ±10 meters, an attitude sensor for roll, pitch and yaw, pressure sensors, a servo controller, and a Freewave radio modem that sent telemetry at 115.2 kbps over a range of up to 20 miles. The software is modular C++, with a Windows ground station and a joystick for the pilot, and an onboard module we called the Brain where the control loop ran on its own thread.

When I wrote it up, the system was in flight testing at our hangar at Milton Field, east of Charlottesville, with six line handlers on the ground. The thesis was a finalist at UVA's 2000 Research and Design Symposium, one of 15 out of 250, and that July I presented the paper at the 3rd Annual AA/AIAA Airship Convention in Friedrichshafen, Germany, where the Zeppelins came from. The next phase, Sunjammer, was to take the pilot out of the loop entirely.

- [Development of a Semi-Autonomous Control System for the UVA Solar Airship Aztec](/assets/files/Turner%20-%20Development%20of%20a%20Semi-Autonomous%20Control%20System%20for%20the%20UVA%20Solar%20Airship%20Aztec.pdf) (PDF, 11 pages)
