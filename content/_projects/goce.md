---
source_id: project:goce
title: GOCE gravity satellite
era: aerospace
status: archived
year: 2002
role: Attitude and drag-free control modeling, Astrium
summary: ESA's Gravity field and steady-state Ocean Circulation Explorer. At Astrium in Germany I worked on simulation of its drag-free and attitude control; it launched in 2009 and its gravity map now underpins new geodetic models.
writeup_url: https://highearthorbit.com/articles/goce-the-hidden-life-of-a-satellite/
---

From May to December 2002 I was living on Lake Constance and working as a Praktikant, an engineering intern, for Astrium in Immenstaad, just outside Friedrichshafen, on the Gravity field and steady-state Ocean Circulation Explorer, GOCE. The idea is to measure Earth's gravity at every point above the surface, precisely enough to correct GPS heights, see density differences inside the planet (a mountain with less gravity than it should have is probably hollow, like a volcano), and track ocean currents. To feel those tiny differences GOCE carried gradiometers built around free-floating test masses, which meant the spacecraft had to cancel out everything else, including the atmosphere. It flew at about 260 kilometers, low enough that drag never stops, so ion thrusters push continuously against it. It even had fins.

My job was on that drag-free and attitude control subsystem, DFACS. With my boss Axel, I integrated models from Alenia Spazio in Italy and the other contractors into a single Matlab/Simulink model of the spacecraft, which we used to check that it would reach and hold a drag-free state through its orbit and attitude maneuvers. I wrote the flight sensor and actuator models in Simulink, integrated C and C++ aerodynamic modeling code into the real-time simulation, and documented all of it for whoever maintained it next. A fair amount of that summer was waiting for model files to arrive from Italy. I wrote about it at the time on my old blog, "An American Engineer in Germany."

Then the project was shelved, or so I was told about six months after I left. Years later, at a workshop in Rome, a UNOSAT director mentioned that GOCE was finished and being boxed up for shipping. It launched from the Plesetsk Cosmodrome on March 17, 2009, flew for four years and eight months, and ended its mission in November 2013. I [wrote about seeing it finally fly](/articles/goce-the-hidden-life-of-a-satellite/) a few weeks after launch.

The part I didn't see coming is how it came back around. I left the space industry partly out of frustration with exactly this kind of cancellation, went off to build mapping software, and now the gravity data from that satellite is part of the foundation for the new geodetic models that the mapping software I work on uses every day.
