<?php
/**
 * Plugin Name:       Stackable Auto Heading
 * Description:       Simple WordPress plugin for people who only want to use Stackable Heading, when pasting ready‑formatted content.
 * Version:           1.0.0
 * Author:            Filip.us
 * License:           GPL-2.0-or-later
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Disable the core Heading block (core/heading) in the editor.
 */
function htsc_disable_core_heading( $allowed_blocks, $editor_context ) {
	// Only in block editor contexts where we have a post.
	if ( empty( $editor_context->post ) ) {
		return $allowed_blocks;
	}

	// If allowed_blocks is true, we need to build the list from registry.
	$registry = WP_Block_Type_Registry::get_instance()->get_all_registered();
	$allowed  = array();

	foreach ( $registry as $name => $block_type ) {
		if ( 'core/heading' === $name ) {
			continue; // Skip core heading.
		}
		$allowed[] = $name;
	}

	return $allowed;
}

/**
 * Enqueue editor script that converts core/heading to stackable/heading.
 */
function htsc_enqueue_editor_script() {
	// Only load in block editor.
	wp_enqueue_script(
		'htsc-convert-core-heading-to-stackable',
		plugin_dir_url( __FILE__ ) . 'js/convert-core-heading-to-stackable.js',
		array( 'wp-data', 'wp-blocks', 'wp-editor', 'wp-block-editor' ),
		'1.0.0',
		true
	);
}
add_action( 'enqueue_block_editor_assets', 'htsc_enqueue_editor_script' );