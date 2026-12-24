<?php
/**
 * Plugin Name: Table Of Content Block
 * Description: The Table of Contents block automatically generates a table of contents for your WordPress post or page.
 * Version: 1.0.11
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * Requires at least: 6.5
 * Requires PHP: 7.2
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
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

		if ( ! isset( $tbcnb_fs ) ) {
			require_once dirname( __FILE__ ) . '/vendor/freemius-lite/start.php';

			$tbcnb_fs = fs_lite_dynamic_init( array(
				'id'                  => '20172',
				'slug'                => 'table-of-content-block',
				'type'                => 'plugin',
				'public_key'          => 'pk_76ee353e51da337d61c9d64277075',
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
				add_action( 'admin_init', [ $this, 'guardOptInAjax' ], 1 );
				add_filter( 'content_save_pre', [ $this, 'customCSS' ] );
			}

			// The opt-in SDK (vendor/freemius-lite) is shared by bPlugins plugins, and the first copy loaded handles every
			// plugin's requests. Its checks are repeated here, so an outdated copy in another plugin can't be reached without them.
			function guardOptInAjax(){
				if ( !wp_doing_ajax() ) {
					return;
				}

				$action = isset( $_REQUEST['action'] ) ? sanitize_key( wp_unslash( $_REQUEST['action'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Only selects which check to run.
				if ( 'fs_init' !== $action && !preg_match( '/^(bsdk_fetch_info_\d+|fs_notice_dismiss_[a-z0-9_-]+)$/', $action ) ) {
					return;
				}

				if ( !current_user_can( 'manage_options' ) ) {
					wp_send_json_error( null, 403 );
				}

				$nonce = isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '';
				if ( !wp_verify_nonce( $nonce, 'wp_ajax' ) ) {
					wp_send_json_error( null, 403 );
				}

				// Activation data must come with the {slug}_activate_new nonce that the opt-in return URL carries.
				$info = isset( $_POST['info'] ) && is_array( $_POST['info'] ) ? map_deep( wp_unslash( $_POST['info'] ), 'sanitize_text_field' ) : [];
				if ( 'fs_init' === $action && ( !empty( $info['user_id'] ) || isset( $info['pending_activation'] ) ) ) {
					$fs_action = $info['fs_action'] ?? '';
					if ( !preg_match( '/^[a-z0-9-]+_activate_new$/', $fs_action ) || !wp_verify_nonce( $info['_wpnonce'] ?? '', $fs_action ) ) {
						wp_send_json_error( null, 403 );
					}
				}
			}

			// Advanced > Custom CSS goes onto the page as it is written. As in WordPress itself, only users who may edit CSS
			// (edit_css: administrators and editors) keep it: for anyone else it is taken out when the post is saved.
			function customCSS( $content ){
				if ( !is_string( $content ) || false === strpos( $content, 'table-of-content-block/' ) || false === strpos( $content, 'css' ) || current_user_can( 'edit_css' ) ) {
					return $content;
				}

				$changed = false;
				$blocks  = $this->removeCustomCSS( parse_blocks( wp_unslash( $content ) ), $changed );

				return $changed ? wp_slash( serialize_blocks( $blocks ) ) : $content;
			}

			private function removeCustomCSS( $blocks, &$changed ){
				foreach ( $blocks as $i => $block ) {
					if ( 'table-of-content-block/table-of-content' === $block['blockName'] && !empty( $block['attrs']['advanced']['css'] ) ) {
						unset( $blocks[ $i ]['attrs']['advanced']['css'] );
						$changed = true;
					}

					if ( !empty( $block['innerBlocks'] ) ) {
						$blocks[ $i ]['innerBlocks'] = $this->removeCustomCSS( $block['innerBlocks'], $changed );
					}
				}

				return $blocks;
			}

			function onInit(){
				register_block_type( __DIR__ . '/build' );
				wp_set_script_translations( 'table-of-content-block-table-of-content-editor-script', 'table-of-content-block', TBCNB_DIR_PATH . 'languages' );

				// Google Fonts load only after an administrator turns them on in Table of Contents > Settings.
				$google_fonts = (bool) get_option( 'tbcnb_google_fonts', false );
				$settings_url = ! $google_fonts && current_user_can( 'manage_options' ) ? admin_url( 'admin.php?page=table-of-content-block#/settings' ) : '';

				$no_headings  = __( 'No headings were found on this page!', 'table-of-content-block' );

				wp_add_inline_script(
					'table-of-content-block-table-of-content-editor-script',
					sprintf( 'window.tbcnbGoogleFonts = %s; window.tbcnbGoogleFontsUrl = %s; window.tbcnbCustomCSS = %s; window.tbcnbNoHeadings = %s;', wp_json_encode( $google_fonts ), wp_json_encode( $settings_url ), wp_json_encode( current_user_can( 'edit_css' ) ), wp_json_encode( $no_headings ) ),
					'before'
				);
				wp_add_inline_script(
					'table-of-content-block-table-of-content-view-script',
					sprintf( 'window.tbcnbGoogleFonts = %s; window.tbcnbNoHeadings = %s;', wp_json_encode( $google_fonts ), wp_json_encode( $no_headings ) ),
					'before'
				);
			}

		}
		new TBCNB_Table_Of_Content_Block();
	}

	require_once TBCNB_DIR_PATH . 'includes/Dashboard.php';
}
