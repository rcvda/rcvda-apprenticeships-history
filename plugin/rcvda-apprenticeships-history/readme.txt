=== RCVDA Apprenticeships — Long View ===
Contributors: RCVDA
Requires at least: 6.0
Tested up to: 6.6
Stable tag: 0.1.1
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

= 0.1.1 =
Choropleth projection fix: apply the cosine-of-latitude correction so the Tees Valley map is drawn in correct proportions (it was stretched east-west).

= 0.1.0 =
Initial release. The long-view retrospective, sharing the renderer and dataset of rcvda-apprenticeships
and defaulting to the full 2010/11-onward window with a retrospective framing.
