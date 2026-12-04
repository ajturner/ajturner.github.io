---
source_id: post:2026-12-04-seven-of-thirteen
title: Seven of Thirteen
slug: seven-of-thirteen
date: '2026-12-04'
summary: At FedGeoDay 2026 I sorted Denice Ross's Baker's Dozen of essential datasets by who actually produces
  them. Seven come from federal agencies and six come from networks, curators and other sources, and that split
  says a lot about where federal open data is fragile.
categories:
- Government
- Data
tags:
- fedgeoday
- open-data
- hifld
- standards
- ai
format: markdown
---

On April 22, 2026 I spent the morning at FedGeoDay, at the U.S. Census Bureau's headquarters in Suitland, Maryland, on a panel about the future of open data for federal programs. Eddie Pickle moderated, and I shared the stage with Denice Ross, John Crowley and Tim Stryker. Denice gave the keynote just before us. She is now a Senior Fellow at the Federation of American Scientists and was most recently U.S. Chief Data Scientist, and I've known her since she was running the Greater New Orleans Community Data Center in the years after Katrina. She opened with what she called a Baker's Dozen of essential geospatial datasets, thirteen federal sources that quietly underpin everything from utility planning to wildlife management, all of which appear among the use cases her team collects at [essentialdata.us](https://essentialdata.us/use-cases).

During her talk I did something I've been doing more often lately. I took a photo of her slide, dropped it into Claude, and asked it to trace the underlying source of each dataset. About twenty seconds later I had a small interactive page that let me sort the thirteen by who produces them. Seven came from federal agencies, and six did not. I've rebuilt that page as a [Baker's Dozen explorer](/assets/files/talks/2026-04-22-fedgeoday-bakers-dozen.html) so you can filter it yourself.

The North American Bat Monitoring Program is a network of about 300 partner organizations contributing observations. Argo floats come from some thirty nations. The CDC's PLACES dataset is statistical modeling layered on top of state health surveys. So in practice a lot of federal data is less a federal product than a federal aggregation, and that matters quite a bit when you ask what happens if someone stops paying for it.

## Sorting the thirteen

I grouped them by who produces the observations rather than who hosts the download. Those are different questions, and mixing them up causes most of the confusion.

**Only a national government can make these.** NEXRAD is about 160 radars and decades of capital. USGS groundwater levels come from a federally operated well network. FEMA's National Flood Hazard Layer is tied to the legal machinery of the flood insurance program. Then there are the Forest Service fire danger ratings, NOAA's National Blend of Models and the WRF weather model, NASA's GEOS composition forecast, and the Census Bureau's LEHD commuting data, built from wage records nobody outside the Bureau is allowed to touch. Each of those seven rests on sensors, compute or legal access that nobody else can replicate.

**Federal coordination, network production.** NABat, Argo and CDC PLACES are federally coordinated, but the observations come from partners, other nations and state-run surveys. For these three the federal contribution is the schema, the hosting and a great deal of patience.

**Federal curation of other people's data.** HIFLD Open compiled infrastructure layers from many federal, state and local sources, and much of its real product was the review that decided what could be shared. NOAA's Vegetation Health Index is derived from a satellite stream whose continuity isn't guaranteed. If the curator stops, the sources are still out there, but the common picture is gone.

**Nobody's canonical version.** Sea level rise has a NOAA viewer, a NASA portal and projections from coastal states and nonprofits, and they don't all agree.

Seven, three, two, one. The first group is what people picture when they say "federal open data." The other six are where the fragility lives, because there the federal job is coordination.

## The megaphone

There's a comfortable shorthand in our community where federal open data means the government produced a dataset and made it open: NEXRAD, USGS stream gauges, the Landsat archive. Those are real, expensive, operationally difficult things only a national government can sustain. They are also a minority of what people actually use.

The rest is a coordination function. Communities are already producing the data, probably for their own needs. The federal role is to define the use cases, fund the infrastructure, set the semantic relationships that let different states report into the same schema, and put the result in front of people who would never otherwise find it. On the panel I called this the megaphone role. I also pointed out that the square meter each of us was sitting in probably has 30 to 40 different agencies that care about it, each in a different administrative area. If they share their data, anyone can bring it back together to answer their own question. Of course that connective work is exactly what's hardest to fund, and the first to go when budgets contract.

Partway through the panel I said something I knew would be provocative: that I think we're at the end of standards. John Crowley, who leads US partnerships for MapAction and has spent about twenty years on humanitarian data, pushed back, and he was right to. The geospatial community's standards work is what lets humanitarian teams pull together imagery, roads and damage assessments in a crisis, and a lot of what a disaster manager knows isn't written down anywhere.

What I meant was narrower. Technical serialization standards are close to the end of their run as the thing that limits us. Getting four disparate datasets into one analysis used to mean negotiating four APIs and four formats. Now you can point an AI at any of them and it will inspect the interface, translate and integrate, so the conformance work that used to dominate the cost is collapsing. Semantic standards are another matter, and that's what John was defending. What counts as rural in the U.S. versus in India? What counts as a medical facility? Later in the panel I clarified that I was talking about the curly braces, and that shared meaning is where the standards work belongs now.

## Three weeks

The other story I told was about [HIFLD Open](/articles/dhs-hifld-open-open-data-for-economic-resiliency/), which DHS announced in February 2016 and which I helped launch. The Homeland Infrastructure Foundation-Level Data program had about 500 datasets. Deciding to make roughly half of them open took years of policy work, and the technology to serve them took about three weeks.

That ratio of years of policy to weeks of technology is still the real story of federal open data in 2026. The platforms, schemas and publishing tools are commodities now. What's hard is convincing institutions to share what they already have, building the relationships that make sharing safe, and keeping the funding alive long enough for a network to mature. John described what his sector is living through after losing USAID funding: smaller samples, less frequent collection, and hard choices about which populations to count first. The datasets mostly survive. The people and partnerships that kept them current are much harder to replace.

So if you picture federal open data as the government producing big datasets and dropping them on a portal, you'll keep building lakes when the job calls for networks, and funding production when the gap is curation, semantic stewardship and the unglamorous work of keeping people in a room long enough to trust each other with their data. Seven of the thirteen come from federal sources and six come from somewhere else. I'd like to see us fund the connective tissue between those two halves before it quietly comes apart. You can [try the explorer](/assets/files/talks/2026-04-22-fedgeoday-bakers-dozen.html), watch the panel on the [FedGeoDay recording](/talks/2026-04-22-fedgeoday-2026/), and tell me [where you'd sort them](https://nullisland.social/@ajturner).
