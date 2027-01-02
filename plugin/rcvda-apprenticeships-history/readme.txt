=== RCVDA Apprenticeships — Long View ===
Contributors: RCVDA
Requires at least: 6.0
Tested up to: 6.6
Stable tag: 0.2.9
License: MIT

The long-view apprenticeships retrospective for the five Tees Valley authorities (2010/11 onward).

== Description ==
Renders the long-view apprenticeships retrospective via the [rcvda_apprenticeships_history] shortcode:
the same KPI tiles and hand-built SVG panels as the current-system dashboard, but over the full
2010/11-onward series — the pre-levy peak, the post-2017 fall and the shift up the levels. Reads the
shared open-data repo rcvda/tees-valley-apprenticeships over jsDelivr, with a bundled fallback. Borough
breakdowns beyond total starts begin 2019/20; ethnicity and sector subject area are a 2024/25 snapshot.

== Shortcode ==
[rcvda_apprenticeships_history]                 — the long-view retrospective, live (2010/11 onward)
[rcvda_apprenticeships_history since="2014/15"] — change the earliest year shown
[rcvda_apprenticeships_history source="bundled"]— self-contained from the bundled copy
[rcvda_apprenticeships_history title="none"]    — suppress the masthead heading

== Changelog ==

= 0.2.9 =
On phones the boroughs panel now scrolls away with the page instead of staying fixed over the charts. Tablets and computers are unchanged.

= 0.2.8 =
* Apprenticeship vacancies (England) corrected: every year was shown at double its true value, because the yearly total was added to the 12 months. 2025/26 is left out until the year is complete.
* Source lines and charts start at the same height across each row of panels, including where one source runs to two lines.

= 0.2.7 =
* Live adverts panel now states how many more adverts NHS Jobs and Civil Service Jobs list in Tees Valley. These are counted separately and are not in the bars.

= 0.2.6 =
* New panel: live apprenticeship adverts per 100,000 working-age residents for each borough, Tees Valley, the North East and England, with the counts in the rollover. Counts refresh weekly from the DfE Display Advert API through the shared data repo.

= 0.2.5 =
Provider-funding series now starts in 2018/19, because DfE's 2017/18 file leaves out levy payments and is not comparable. Procured non-levy contracts are counted as non-levy, not other; totals are unchanged.

= 0.2.4 =
Starts by sex now lists female first and uses dark blue and turquoise in place of dark blue and dark pink. Ethnic group labels follow the GOV.UK style, from the shared data feed.

= 0.2.3 =
Levy vs non-levy starts and the provider-type panel now compare England with the North East as percentages, with the underlying counts in the rollover. The four smallest provider types are combined in the chart and listed in the rollover. North East series use the DESIGN.md rust (#B7410E) in place of grey. The levy funding panel now shows levy as a share of provider funding for England and the North East, from 2018/19 (DfE's 2017/18 file leaves out levy payments). Restored readme.txt, emptied in error at 0.2.1.

= 0.2.2 =
National-HQ specialist providers flagged in the provider-funding section. Five Tees Valley-based providers that deliver UK-wide (Baltic Training Services, Kleek Apprenticeships, TICA, Medipro, Cipher Medical Consultancy) now carry a "UK-wide" tag in the provider ranking, a "National-HQ providers" KPI reports their combined funding and share (£21.0m, 37% of the Tees Valley total in 2024/25), and a "Tees Valley total" toggle switches the headline figure, trend and share between all providers and locally-rooted only (national-HQ specialists set aside) — locally-rooted Tees Valley funding sits at ~£35m, close to the area's population share. Surfaces that Tees Valley, Darlington especially, is a national hub for specialist-sector apprenticeship training.

= 0.2.1 =
Provider-funding section polish: standardised the vertical spacing between the stacked panel groups to match the rest of the dashboard; widened the Tees Valley provider ranking so names show in full; and cleaned the display names across the ranking and the trend legend (dropped “Limited”/“Ltd”; Hartlepool College of Further Education → Hartlepool College; The Education Training Collective → ETC).

= 0.2.0 =
Added a “Where the money goes — provider funding” section: apprenticeship funding paid to training providers (DfE/ESFA final funded values, 2017/18 onward — the levy era), with Tees Valley / North East / England comparisons, a Tees Valley provider ranking, top-provider trends, and the England levy-vs-non-levy trend. A Registered-location / Local-view basis toggle switches whether known Teesside providers registered elsewhere (e.g. TTE Training) count as Tees Valley. Provider region from the Ofsted FE & skills provider list; figures are provider-based, not learner geography. Fed by the shared tees-valley-apprenticeships repo.

= 0.1.1 =
Choropleth projection fix: apply the cosine-of-latitude correction so the Tees Valley map is drawn in correct proportions (it was stretched east-west).

= 0.1.0 =
Initial release. The long-view retrospective, sharing the renderer and dataset of rcvda-apprenticeships
and defaulting to the full 2010/11-onward window with a retrospective framing.
