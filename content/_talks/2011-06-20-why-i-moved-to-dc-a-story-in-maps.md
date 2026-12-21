---
source_id: talk:2011-wherecampdc-story-in-maps
title: Why I Moved to DC, a Story in Maps
date: '2011-06-10'
event: WhereCampDC 2011, Spatial Ignite
location: National Geographic, Washington, DC
youtube_id: GAwN17vimCM
writeup_url: https://highearthorbit.com/articles/a-company-and-a-son/
summary: How my wife and I chose a house on Capitol Hill by mapping open data in GeoCommons, from L'Enfant's
  1791 plan to Capital Bikeshare docks, plus the announcement that GeoCommons analysis was opening up
  to everyone.
synced:
  title: Why I moved to DC, a Story in Maps at WhereCampDC
  published_at: '2011-06-20'
  channel: WhereCampDC
  description: "Andrew Turner of GeoIQ: \"Why I moved to DC, a Story in Maps\" at WhereCampDC's Friday\
    \ June 10th Spatial Ignite.\r\n\r\nVideo by TuckerWalsh.com"
  thumbnail: https://i4.ytimg.com/vi/GAwN17vimCM/hqdefault.jpg
---

[Download the video](/assets/video/2011-06-10-spatial-ignite-why-i-moved-to-dc.mp4) (7.5 minutes, 20 MB). An archive copy of the recording WhereCampDC posted to YouTube on June 20, 2011. Video by [TuckerWalsh.com](http://tuckerwalsh.com). I wrote about watching it again in [Watching Back: Why I Moved to DC](/articles/watching-back-why-i-moved-to-dc/).

## Transcript

*Machine transcript of the recording, lightly corrected for names. Words the recording doesn't make clear are marked [unclear].*

Hi, my name is Andrew Turner. I'm super excited to be here. I think we've talked about doing this for a long time, while my slides are coming up. So excited to be here tonight, and I hope everyone comes tomorrow to start sharing their ideas.

So I want to tell a story about what I've done, about how you use these tools. I think Selene said it in the end: I just want to find out something, I want to do something, I don't really necessarily care what's going on underneath. And I'll talk a lot about how I moved to DC, working for GeoIQ, a DC-based company, DC-founded company, and why I got excited about moving here.

So in 1791, Pierre Charles L'Enfant worked with George Washington to plan out the city of DC. And he took all the maps from all the other European cities around the world and said, how can we make this both similar in understanding, but different? And these broad avenues, with these gorgeous views down the way, it was a really brand new idea. And unfortunately, it didn't really happen the way he wanted it to; it took a long time. But if you actually go and look at what this looks like on top of a current map of DC, it actually turned out pretty accurate, even though it took another 100 years to do this.

The nice thing about DC, interestingly enough, is you hear this phrase "ten miles square." And if people look at the map, what does that mean? It originally was actually a square box, 10 miles, between Maryland and Virginia, that was given to form DC, and Alexandria's down there a little bit. And sorry for my slide, but you'll see eventually, about the 1830s, Alexandria wasn't doing so well. Congress couldn't pay attention to it. Poor tax base, no one wanted to live there. So they eventually cut off Alexandria and said, not a big loss. Probably today I think they'd argue that was a big mistake; possibly they could use that kind of money now. But there you are in terms of how DC has actually come to shape itself to what it looks like today.

And you can see in the middle of there Pierre Charles L'Enfant's original plan. This is what it looked like from 1791. They built the White House and they built the Capitol building and Pennsylvania Avenue and the Mall, and that was about it. There was almost nothing else going on for about another 100 years. And in a second here my slide should change. So it's amazing how it's actually evolved and what actually happened to make it go forward. So we hit the button. This is way too much time. So you can see it's fading away also, so cool. Animation.

So this is the DC you'll notice now, and you'll see on flags and on bumper stickers, "no taxation without representation" kind of thing. This is the DC we have today. So what happened, actually, about the 1900s was the American Institute of Architects came and presented about the original L'Enfant plans. Constitution Avenue was a big, excuse me, a canal, but it had trash and stuff in it. And they actually started thinking about, well, let's revitalize the city, and that's when it kind of exploded.

And so when we went to move to DC, we said, we're working in DC. We don't [unclear] live in this brand new area that was started around the 1900s. So I pulled in Redfin data. Let's go take some of this open data on the web; I don't care what format it is, I just want to plot it on a map. So I pulled it into GeoCommons, put it on the map by house price. I used to live in Detroit for a while. I got totally bored and tired of driving cars and long commutes, so I had to live on the Orange Line of the Metro system, or maybe not on the Orange Line.

But there's also this great system called Capital Bikeshare, where you can rent bikes for half an hour for free and ride them around. The funny thing about Capital Bikeshare is it's great, except there's this golden moment of actually finding a bike at one of the docks. It's crazy awesome, I've just got [unclear] and I found it. The problem is then docking that bike on the other side. This is typically what I look like now when I'm looking around DC: these red X's are areas where there's no docks. I'm going to go ride my bike up, I'll pull up to a dock, and they'll say, oh cool, the dock's full, can you ride back to Eastern Market where you came from to put the bike back? It's like, oh, it's some great exercise.

So let's go back to looking around various house prices that you want to buy in these areas, and somewhere close to the Metro station. So I just want to filter down by house price and by bedrooms and then possibly by year built. I'd like some kind of old Victorian style house if possible, so let me see what's available in the area. So typical kinds of ways to dive through data, to see what that looks like in the end, and see where it is, maybe next to Capital Bikeshare again, near Metro stations.

But I want to actually start asking more questions, not just near Metro stations but literally within a certain distance. I found about half a mile, maybe two thirds of a mile, is a good distance. So in GeoCommons I went and did a quick analysis, did a buffer around every one of the Metro stations to get a certain distance, to go and find out, okay, here are the walking distances that are pretty good. I can get to the Metro and catch it, or come back at night after a long day of work, or at the bar. And see those distances on the map, and quickly build a visualization, and then maybe send that off to my wife.

And so my wife and I started collaborating around these maps and doing these things together. And geeks we are, we actually started a blog so we could share this with our family members about the houses we were looking at. So we started blogging about the Walk Scores and EveryBlock and the nearest Metro stations, blogging photos, prices, things like that. And then our families could come in and rate them, and we mapped those back out, ratings by family. So going back to ratings by family against house prices against Walk Score, now pulling in Metro locations and walkability distance and dog parks.

And now I actually want to filter it down and only see the couple of houses that are relevant to me that we want to go and visit, because again, I work for a startup, we're very busy, not much time. So I just need to see a few houses here and start diving in and looking at those specific houses, and maybe get a realtor at some point. I don't know, they seem pretty irrelevant now, which is pretty amazing.

And actually now go filter down by square footage, but also start looking at underlying demographics. DC has an awesome data catalog. Start pulling crime data. Pulling in an old WMS, actually, here: old streetcar locations. But that's old, so here are the proposed streetcar locations. So Metro, Capital Bikeshare now, but what eventually will I have when the streetcar trolleys are being built in DC? How will that be near one of those houses, both for usability as well as resellability of the house? So starting to do this personal analysis, and then out to the family: what do you think? Where are we going to eat, where are we going to go drinking? Pulling the microbreweries, pulling the restaurants by health code violations, by the health reviews. This data is all available. Quickly, within a couple of minutes, I pull this data together and start making some complex decisions.

There's a really nice house there between Stanton Park and Lincoln Park, and in the end we ended up finding this really nice three-story Victorian house. So this is the house we bought. It was built in 1899, Victorian-esque style. You know, a lot of workers had a lot of money but had no actual money to pay for an architect, so they kind of said, let's throw a whole bunch of things on it. But so far this has worked out well.

But the overall story here, about us personally finding a house, was opening up tools and making them available for us to dive through all kinds of different data to answer our own questions. But what happens when you start applying these same tools and letting everyone collaborate around this? I can send this to the government, to Capital Bikeshare, to the Metro [unclear] and share that information about pulling in climate data.

So in the end it's all about open data and access to this information, being able to pull it in; the tools to utilize this that make sense to me as a user, pulling them in on the web, on my mobile device, doing what I want with them; being able to ask questions and analyze them relevant to me; and then collaborate with people to share consensus, that my wife likes it and our dog likes it and my family likes it. And then helping build communities. Now I'm living in this community, now I want to share this information. How can we improve our neighborhood, [unclear] block party, where should we go and promote more Capital Bikeshare, what can we do to actually improve ourselves? By flipping around after the buying process, actually moving to building a better local area around us.

So someday I want to announce, and it's available today, [unclear] announced on Monday, but GeoCommons is opening up analysis for everybody. So anybody can go to GeoCommons now and do full spatial analysis for free through our workflow, be able to do whatever they want, share it around with other people. Those analyses, everything I've done here, is free to do. And it's not just about the analysis we've built in; you can actually go program your own analyses, so functions, equations, taking your knowledge and sharing it with the world. Building widgets, like you do data and maps, and sharing that with other people. So if you want to do a return on investment calculator, if you want to do a Walk Score calculator, you can go program these in and share them out.

So for everyone who's in DC, thank you. I look forward to being neighbors with you and building more maps.
