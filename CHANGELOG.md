# Changelog — RCVDA Apprenticeships — Long View

## 0.2.1
Provider-funding section polish: standardised the vertical spacing between the stacked panel groups to match the rest of the dashboard; widened the Tees Valley provider ranking so names show in full; and cleaned the display names across the ranking and the trend legend (dropped “Limited”/“Ltd”; Hartlepool College of Further Education → Hartlepool College; The Education Training Collective → ETC).

## 0.2.0
Added a “Where the money goes — provider funding” section: apprenticeship funding paid to training providers (DfE/ESFA final funded values, 2017/18 onward — the levy era), with Tees Valley / North East / England comparisons, a Tees Valley provider ranking, top-provider trends, and the England levy-vs-non-levy trend. A Registered-location / Local-view basis toggle switches whether known Teesside providers registered elsewhere (e.g. TTE Training) count as Tees Valley. Provider region from the Ofsted FE & skills provider list; figures are provider-based, not learner geography. Fed by the shared tees-valley-apprenticeships repo.

## 0.1.1
Choropleth projection fix: apply the cosine-of-latitude correction so the Tees Valley map is drawn in correct proportions (it was stretched east-west).

## 0.1.0
Initial release — the long-view apprenticeships retrospective (2010/11 onward) for the five Tees Valley
authorities. Shares the renderer and dataset of `rcvda-apprenticeships`; defaults to the full window
with a retrospective framing passed as the lede.
