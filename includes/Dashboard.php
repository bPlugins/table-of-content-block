<?php

if ( ! defined( 'ABSPATH' ) ) { exit; }

class TBCNB_Dashboard {

	public $menu_slug = 'table-of-content-block';

	public function __construct() {
		add_action( 'admin_menu', [ $this, 'adminMenu' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
		add_action( 'wp_ajax_tbcnb_save_google_fonts', [ $this, 'saveGoogleFonts' ] );
	}

	// Settings > Load Google Fonts. Off until an administrator turns it on.
	public function saveGoogleFonts() {
		check_ajax_referer( 'tbcnb_save_google_fonts', 'nonce' );

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( null, 403 );
		}

		$enabled = isset( $_POST['enabled'] ) && 'true' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );

		update_option( 'tbcnb_google_fonts', $enabled ? 1 : 0 );

		wp_send_json_success( [
			'enabled' => $enabled,
			'message' => __( 'Setting saved.', 'table-of-content-block' ),
		] );
	}

	public function adminMenu() {
		add_menu_page(
			__( 'Table of Contents', 'table-of-content-block' ),
			__( 'Table of Contents', 'table-of-content-block' ),
			'manage_options',
			$this->menu_slug,
			[ $this, 'renderPage' ],
			// phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode -- WordPress takes an SVG menu icon as a base64 data URI.
			'data:image/svg+xml;base64,' . base64_encode( '<svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 237.1 300" xml:space="preserve"> <g> <path fill="#ffffff" d="M117.9,0c14.1-0.7,27.3,7.4,32.3,20.7c8.7,1.2,21.6-2.4,28.5,3.4c2.1,4.7,0.4,10.3,0.8,15.4c16.5,0.7,35.7-4.4,48.7,8.6 c11.9,12,8.1,29.6,8.7,44.9c0,41.7,0,83.4,0,125.1c0,15.4,0,30.8,0,46.1c2.1,27.1-15.3,38-40.6,35.8c-45.5,0-90.9,0-136.4,0.1 c-17.5-1.1-37.9,4.5-52-8.8c-9.1-9.7-7.4-23-7.6-35.3c0-13.2,0-26.3,0-39.5c0-41.5,0-83.1,0-124.6c-1.1-22.5-0.1-50.5,28.7-52.4 c9.6,0,19.3,0,28.9,0.1c0.2-4.7-1.3-12.6,1-15.9c7.8-4.8,18.8-1.4,27.7-2.3C90.3,7.8,104.2-0.8,117.9,0z M102.3,21.9 c-2.2,3.3-3.3,7-4.6,10.7c-4.7,5.9-18,2.1-25.2,3.4c0,9.3,0,18.5,0,28.1c30.5,0,61,0,92.4,0c0-9.3,0-18.5,0-28.1 c-8-0.9-18,1.8-24.8-2c-1.7-1.8-2.2-3.1-2.9-5.5C133,12.5,112.1,8.8,102.3,21.9z M18.6,59.9c-5,7.2-2.9,16-3.3,24.2 c0,12.2,0,24.5,0,36.7c0,38.6,0,77.1,0,115.7c1.3,11.6-3.3,35.6,3.3,43.9c5,5,11.7,5,18.3,4.8c12.2,0,24.4,0,36.6,0 c34,0,68,0,102,0.1c14.3-1.5,31.3,4.3,43.4-5.1c5.8-8.6,1.7-20.4,2.9-30.2c0-44.1,0-88.2,0-132.3c0-11.5,0-23.1,0-34.6 c-0.4-8.8,1.8-18.2-4.9-25c-8.7-7.5-26.2-2.7-37.4-4c-0.8,9.3,3.4,26.6-11.4,24.6c-19.8,0.1-39.5,0.1-59.3,0.1 c-11.9,0-23.7,0-35.6,0.1c-9.9,0.1-9.9,0.1-13.6-2.6c-2.9-6.9-1-14.9-1.8-22.2C44.9,55.3,28.6,49.4,18.6,59.9z" /> <g> <path fill="#ffffff" d="M193.2,135h-81.4c-4.4,0-7.9-3.5-7.9-7.9v0c0-4.4,3.5-7.9,7.9-7.9h81.4c4.4,0,7.9,3.5,7.9,7.9v0 C201.1,131.5,197.5,135,193.2,135z" /> <path fill="#ffffff" d="M193.2,190.8h-81.4c-4.4,0-7.9-3.5-7.9-7.9v0c0-4.4,3.5-7.9,7.9-7.9h81.4c4.4,0,7.9,3.5,7.9,7.9v0 C201.1,187.3,197.5,190.8,193.2,190.8z" /> <path fill="#ffffff" d="M193.2,246.6h-81.4c-4.4,0-7.9-3.5-7.9-7.9v0c0-4.4,3.5-7.9,7.9-7.9h81.4c4.4,0,7.9,3.5,7.9,7.9v0 C201.1,243.1,197.5,246.6,193.2,246.6z" /> <g> <path fill="#ffffff" d="M40.2,131.9c-2.5-2.5-2.5-6.6,0-9.1l0,0c2.5-2.5,6.6-2.5,9.1,0l7.7,7.7c0.4,0.4,1.1,0.4,1.5,0l22.2-22.2 c2.5-2.5,6.6-2.5,9.1,0l0,0c2.5,2.5,2.5,6.6,0,9.1l-29.3,29.3c-1.5,1.5-3.9,1.5-5.5,0L40.2,131.9z" /> </g> <g> <path fill="#ffffff" d="M40.2,187.7c-2.5-2.5-2.5-6.6,0-9.1l0,0c2.5-2.5,6.6-2.5,9.1,0l7.7,7.7c0.4,0.4,1.1,0.4,1.5,0l22.2-22.2 c2.5-2.5,6.6-2.5,9.1,0l0,0c2.5,2.5,2.5,6.6,0,9.1l-29.3,29.3c-1.5,1.5-3.9,1.5-5.5,0L40.2,187.7z" /> </g> <g> <path fill="#ffffff" d="M40.2,243.5c-2.5-2.5-2.5-6.6,0-9.1l0,0c2.5-2.5,6.6-2.5,9.1,0l7.7,7.7c0.4,0.4,1.1,0.4,1.5,0l22.2-22.2 c2.5-2.5,6.6-2.5,9.1,0l0,0c2.5,2.5,2.5,6.6,0,9.1l-29.3,29.3c-1.5,1.5-3.9,1.5-5.5,0L40.2,243.5z" /> </g> </g> </g></svg>' )
		);
	}

	public function adminEnqueueScripts( $hook ) {
		// Only load assets on our dashboard page.
		if ( 'toplevel_page_' . $this->menu_slug !== $hook ) {
			return;
		}

		$asset_file = TBCNB_DIR_PATH . 'build/admin.asset.php';
		$asset      = file_exists( $asset_file )
			? require $asset_file
			: [ 'dependencies' => [], 'version' => TBCNB_VERSION ];

		// The shared bpl-tools dashboard components rely on WordPress stores/globals
		// (core-data, components, element, media) that webpack does not capture as
		// script dependencies, so merge the full known-required set.
		$dependencies = array_values( array_unique( array_merge(
			$asset['dependencies'],
			[ 'react', 'react-dom', 'wp-api', 'wp-util', 'wp-data', 'wp-components', 'wp-i18n', 'wp-core-data', 'wp-api-fetch', 'wp-element', 'lodash' ]
		) ) );

		wp_enqueue_style(
			'tbcnb-admin',
			TBCNB_DIR_URL . 'build/admin.css',
			[ 'wp-components' ],
			$asset['version']
		);

		wp_enqueue_script(
			'tbcnb-admin',
			TBCNB_DIR_URL . 'build/admin.js',
			$dependencies,
			$asset['version'],
			true
		);

		wp_set_script_translations( 'tbcnb-admin', 'table-of-content-block', TBCNB_DIR_PATH . 'languages' );
	}

	public function renderPage() {
		$dashboardData = [
			'version'  => TBCNB_VERSION,
			'adminUrl' => admin_url(),
			'googleFonts'      => (bool) get_option( 'tbcnb_google_fonts', false ),
			'googleFontsNonce' => wp_create_nonce( 'tbcnb_save_google_fonts' ),
		];
		?>
		<div id="tbcnbAdminDashboard" data-dashboard="<?php echo esc_attr( wp_json_encode( $dashboardData ) ); ?>"></div>
		<?php
	}
}

new TBCNB_Dashboard();
