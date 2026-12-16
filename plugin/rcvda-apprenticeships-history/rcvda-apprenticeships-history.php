<?php
/**
 * Plugin Name:       RCVDA Apprenticeships — Long View
 * Description:       The long-view apprenticeships retrospective for the five Tees Valley authorities (2010/11 onward), via the [rcvda_apprenticeships_history] shortcode — the pre-levy peak, the post-2017 fall and the shift up the levels, with the same hand-built SVG panels as the current-system dashboard. Reads the shared open-data repo rcvda/tees-valley-apprenticeships over jsDelivr, with a bundled fallback.
 * Version:           0.1.1
 * Author:            RCVDA
 * License:           MIT
 * Text Domain:       rcvda-apprenticeships-history
 * GitHub Plugin URI: rcvda/rcvda-apprenticeships-history
 * Primary Branch:    main
 * Release Asset:     true
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

define( 'RCVDA_APH_VER', '0.1.1' );
define( 'RCVDA_APH_URL', plugin_dir_url( __FILE__ ) );

function rcvda_aph_default_ref() { return apply_filters( 'rcvda_aph_ref', 'main' ); }

function rcvda_aph_cdn_url( $repo, $path, $ref = '' ) {
	$ref = $ref ? $ref : rcvda_aph_default_ref();
	return sprintf( 'https://cdn.jsdelivr.net/gh/%s@%s/%s', $repo, rawurlencode( $ref ), ltrim( $path, '/' ) );
}

function rcvda_aph_register_assets() {
	wp_register_style( 'rcvda-aph', RCVDA_APH_URL . 'assets/css/ap.css', array(), RCVDA_APH_VER );
	wp_register_script( 'rcvda-aph', RCVDA_APH_URL . 'assets/js/ap.js', array(), RCVDA_APH_VER, true );
}
add_action( 'init', 'rcvda_aph_register_assets' );

/**
 * [rcvda_apprenticeships_history source="live" ref="" title="" since="2010/11"]
 */
function rcvda_aph_shortcode( $atts ) {
	$atts = shortcode_atts(
		array( 'source' => 'live', 'ref' => '', 'title' => '', 'since' => '2010/11' ),
		$atts,
		'rcvda_apprenticeships_history'
	);

	wp_enqueue_style( 'rcvda-aph' );
	wp_enqueue_script( 'rcvda-aph' );

	$repo   = 'rcvda/tees-valley-apprenticeships';
	$source = ( 'bundled' === strtolower( $atts['source'] ) ) ? 'bundled' : 'live';
	$bundled_data = RCVDA_APH_URL . 'assets/data/apprenticeships-data.json';
	$bundled_geo  = RCVDA_APH_URL . 'assets/data/geo/tv-boroughs.geojson';

	if ( 'live' === $source ) {
		$src  = rcvda_aph_cdn_url( $repo, 'data/apprenticeships-data.json', $atts['ref'] ); $fb = $bundled_data;
		$gsrc = rcvda_aph_cdn_url( $repo, 'data/geo/tv-boroughs.geojson', $atts['ref'] );   $gfb = $bundled_geo;
	} else {
		$src = $bundled_data; $fb = ''; $gsrc = $bundled_geo; $gfb = '';
	}

	$title = trim( $atts['title'] );
	if ( 'none' === strtolower( $title ) ) { $title = ''; }
	$since = trim( $atts['since'] );
	$lede  = 'The long view of apprenticeships across the five Tees Valley authorities, ' . esc_html( $since ) . ' onward — the pre-levy peak around 2015/16, the fall after the 2017 apprenticeship levy and standards reforms, and the shift up the levels. Starts, achievements and participation by level, age, sex, ethnicity and sector subject area, each compared with the North East region (the DfE statistical region, which includes Tees Valley) and England. Borough breakdowns beyond total starts begin in 2019/20; ethnicity and sector subject area are a 2024/25 snapshot. Counts are rounded to the nearest 10.';

	static $n = 0; $n++;
	$id = 'rcvda-ap-h-' . $n;

	return sprintf(
		'<div class="rcvda-ap" id="%s" data-src="%s" data-fallback="%s" data-geo="%s" data-geo-fallback="%s" data-title="%s" data-since="%s" data-lede="%s"></div>',
		esc_attr( $id ), esc_url( $src ), esc_url( $fb ), esc_url( $gsrc ), esc_url( $gfb ),
		esc_attr( $title ), esc_attr( $since ), esc_attr( $lede )
	);
}
add_shortcode( 'rcvda_apprenticeships_history', 'rcvda_aph_shortcode' );
