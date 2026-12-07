---
source_id: github:ajturner/spacecraft
title: Open-SESSAME
era: aerospace
status: archived
year: 2003
github: ajturner/spacecraft
repo: https://github.com/ajturner/spacecraft
role: Author (graduate thesis, Virginia Tech)
summary: 'Open-Source Extensible Spacecraft Simulation And Modeling Environment: the GPL C++ framework
  from my Virginia Tech master''s thesis, for testing satellite algorithms against models you can read
  and extend.'
writeup_url: https://highearthorbit.com/articles/open-sessame-at-smc-it/
featured: true
synced:
  pages_url: https://ajturner.github.io/spacecraft/
  description: The Spacecraft Simulation Framework is a collection of toolkits & libraries to assist in
    the modeling, testing & analysis of spacecraft.
  stars: 3
  forks: 4
  language: C++
  homepage: http://spacecraft.sourceforge.net
  pushed_at: '2026-12-04'
  topics:
  - portfolio
  archived: false
  url: https://github.com/ajturner/spacecraft
---

When I started graduate work in the Space Systems Simulation Laboratory at Virginia Tech, every spacecraft simulator I could find was either a closed commercial package or a freeware tool that only did one thing, rigid-body attitude on one platform, or visualization with nothing underneath. To test a new attitude control algorithm, like my [neural network controller](/projects/spacecraft-neural-networks/), you had to trust a black box or write the whole simulator yourself. So I wrote one meant to be shared.

Open-SESSAME, the Open-Source Extensible Spacecraft Simulation And Modeling Environment, became my master's thesis, defended in June 2003 with Dr. Christopher Hall chairing my committee. It is about 30,000 lines of object-oriented C++ under the GPL: reference frames, attitude kinematics in every common representation (Euler angles, direction cosines, quaternions, modified Rodrigues parameters), attitude and orbit dynamics, disturbance torques from aerodynamics, magnetics, gravity gradient and solar radiation, and propagators that couple the two. The point was that a student or researcher could read the code to convince themselves it was right, then plug in their own components or real flight hardware. Chris and I presented it at the AAS/AIAA Astrodynamics Conference in Big Sky, Montana, in August 2003.

It lived on SourceForge, with users and developers mailing lists. In 2005 the lab folded it into DSACSS, the software for its distributed spacecraft attitude control simulator, and for years afterward the questions kept arriving, from engineers at Alenia Spazio, JPL, Lockheed Martin, Raytheon and Brazil's INPE among others, about downloading, compiling and using it. By 2007 research groups in the Netherlands, Italy and China were using it, and it kept turning up as the best (only?) open-source spacecraft simulation package. In 2006 a paper on it, "The Development and Use of Open-source Spacecraft Simulation and Control Software for Education and Research," was accepted at NASA JPL's Space Mission Challenges for Information Technology conference. I couldn't make it to Pasadena, so Katie Betchold hung my 3-by-4-foot poster and gave the two-minute precis for me ([the post](/articles/open-sessame-at-smc-it/)). In 2014 I moved the code to GitHub, where it still is.

- [An Open-Source, Extensible Spacecraft Simulation Framework](/assets/files/Turner%20-%20An%20Open-Source%20Extensible%20Spacecraft%20Simulation%20Framework.pdf) (master's thesis, PDF, 105 pages)
