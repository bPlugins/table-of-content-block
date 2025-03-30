<?php
/**
 * Plugin Name: Table Of Content Block
 * Description: The Table of Contents block automatically generates a table of contents for your WordPress post or page.
 * Version: 1.0.1
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * Requires at least:	6.5
*  Requires PHP: 7.2
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: table-of-content-block
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'TBCNB_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.1' );
define( 'TBCNB_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'TBCNB_DIR_PATH', plugin_dir_path( __FILE__ ) );


if( !class_exists( 'TBCNB_Table_Of_Contetn_Block' ) ){
	class TBCNB_Table_Of_Contetn_Block{

		function __construct(){
			add_action( 'init', [ $this, 'onInit' ] );
			add_action('enqueue_block_assets', [$this, 'onEnqueueScripts']);
		}
		function onEnqueueScripts(){
			wp_enqueue_style('tbcnb-fontawesome', TBCNB_DIR_URL . './assets/css/all.min.css', [], "6.4.2");
		}

		function onInit(){
			register_block_type( __DIR__ . '/build' );
		}

	}
	new TBCNB_Table_Of_Contetn_Block();
}