<?php
/**
 * Plugin Name: Table Of Content Block – Auto-Generate Clickable Table of Contents
 * Description: The Table of Contents block automatically generates a table of contents for your WordPress post or page.
 * Version: 1.0.11
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * Requires at least: 6.5
 * Requires PHP: 7.2
 * License: GPLv3 or later
 * License URI: https://spdx.org/licenses/GPL-3.0-or-later.html
 * Text Domain: table-of-content-block
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Another copy of this plugin is already running: this one stays idle
if ( !function_exists( 'tbcnb_fs' ) ) {
	// Constant
	define( 'TBCNB_VERSION', '1.0.11' );
	define( 'TBCNB_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'TBCNB_DIR_PATH', plugin_dir_path( __FILE__ ) );

	// Create a helper function for easy SDK access.
	function tbcnb_fs() {
		global $tbcnb_fs;

		// The SDK needs PHP 7.4. On an older PHP the plugin works without the opt-in.
		if ( ! isset( $tbcnb_fs ) && version_compare( PHP_VERSION, '7.4', '>=' ) ) {
			require_once dirname( __FILE__ ) . '/vendor/freemius-lite/start.php';

			$tbcnb_fs = fs_lite_dynamic_init( array(
				'__FILE__'            => __FILE__,
				'id'                  => '20172',
				'slug'                => 'table-of-content-block',
				'type'                => 'plugin',
				'public_key'          => 'pk_76ee353e51da337d61c9d64277075',
				'icon'                => TBCNB_DIR_URL . 'src/assets/image/icon.png',
				'is_premium'          => false,
				// There is no Pro version: no pricing page, no upgrade links
				'has_premium_version' => false,
				'has_addons'          => false,
				'has_paid_plans'      => false,
				'menu'                => array(
					'first-path'     => 'plugins.php',
					'contact'        => false,
					'support'        => false,
					'pricing'        => false,
				),
			) );
		}

		return $tbcnb_fs;
	}

	tbcnb_fs();
	do_action( 'tbcnb_fs_loaded');

	if( !class_exists( 'TBCNB_Table_Of_Content_Block' ) ){
		class TBCNB_Table_Of_Content_Block{

			function __construct(){
				add_action( 'init', [ $this, 'onInit' ] );
				add_action( 'admin_enqueue_scripts', [ $this, 'optInDetails' ], 11 );
			}

			// The SDK draws its "confirm your email" notice over the close button that WordPress puts on it, so WordPress is asked for the
			// button again. And it keeps the plugin's name on one line, which is too long for a phone.
			function optInDetails(){
				if ( defined( 'BPluginsFSLite::VERSION' ) ) {
					wp_add_inline_script( 'fs-lite-admin-notice-' . BPluginsFSLite::VERSION, 'jQuery( function( $ ){ setTimeout( function(){ $( document ).trigger( "wp-updates-notice-added" ); }, 1000 ); } );' );
					wp_add_inline_style( 'fs-lite-opt-in-' . BPluginsFSLite::VERSION, '#fs_connect nobr{white-space:normal}' );
				}
			}

			function onInit(){
				register_block_type( __DIR__ . '/build' );
				wp_set_script_translations( 'table-of-content-block-table-of-content-editor-script', 'table-of-content-block', TBCNB_DIR_PATH . 'languages' );

				// Google Fonts load only after an administrator turns them on in Table of Contents > Settings.
				$google_fonts = (bool) get_option( 'tbcnb_google_fonts', false );
				$settings_url = ! $google_fonts && current_user_can( 'manage_options' ) ? admin_url( 'admin.php?page=table-of-content-block#/settings' ) : '';

				wp_add_inline_script(
					'table-of-content-block-table-of-content-editor-script',
					sprintf( 'window.tbcnbGoogleFonts = %s; window.tbcnbGoogleFontsUrl = %s;', wp_json_encode( $google_fonts ), wp_json_encode( $settings_url ) ),
					'before'
				);
				wp_add_inline_script(
					'table-of-content-block-table-of-content-view-script',
					sprintf( 'window.tbcnbGoogleFonts = %s;', wp_json_encode( $google_fonts ) ),
					'before'
				);
			}

		}
		new TBCNB_Table_Of_Content_Block();
	}

	require_once TBCNB_DIR_PATH . 'includes/CustomCSS.php';
	require_once TBCNB_DIR_PATH . 'includes/Dashboard.php';
}
