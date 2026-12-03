---
source_id: project:spacecraft-neural-networks
title: Neural networks for spacecraft control
era: aerospace
status: archived
year: 2002
role: Graduate researcher, Virginia Tech (with Dr. Christopher Hall)
summary: Master's research on a satellite attitude controller that learns online, in real time, so a spacecraft can adapt to unknown disturbances and failures instead of falling back to safe mode.
---

Spacecraft are finicky. When something goes wrong, most of them do the only thing they were designed to do: drop into safe mode and wait for engineers on the ground to work out what happened and upload a fix. At Virginia Tech, working with Dr. Christopher Hall in Aerospace and Ocean Engineering, I wanted to see whether the spacecraft could adapt for itself.

A Virginia Space Grant Consortium fellowship paid for the research in 2001–2002, and I presented the paper, "Adaptive Spacecraft Attitude Control Using Neural Networks," at the consortium's student research conference in Hampton in April 2002. It describes a controller that trains while it flies. One neural network learns a model of the satellite's attitude dynamics (quaternion kinematics, Euler's rotational equations, gravity-gradient torque), and a second learns the control law, both updated online in real time so pointing error keeps shrinking through the mission. The motivation was cost and survival. A well-designed network could be reused across missions rather than writing a classical control law from scratch each time, and it could recover from failures like the ones that crippled Mariner 2 and PanAmSat's Galaxy 4 without waiting on the ground. Early simulations modeled and controlled a simple gravity-gradient-stabilized spacecraft well. The next steps were a spacecraft simulator table and then [HokieSat](/projects/hokiesat/), against a conventional gain-scheduled controller. I also looked at the same approach for formation flying, many spacecraft flying together.

The response from industry at the time was blunt: we'll never trust non-deterministic black-box models on a billion-dollar spacecraft. That has aged well, in my favor. The simulation work underneath all of this became [Open-SESSAME](https://github.com/ajturner/spacecraft).

- [Adaptive Spacecraft Attitude Control Using Neural Networks](/assets/files/Turner%20-%20Adaptive%20Spacecraft%20Attitude%20Control%20Using%20Neural%20Networks.pdf), Andrew Turner and Christopher Hall (PDF, 6 pages)
