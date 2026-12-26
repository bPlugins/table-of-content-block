<?php

if ( ! defined( 'ABSPATH' ) ) { exit; }

class TBCNB_Custom_CSS {

	public function __construct() {
		add_filter( 'wp_insert_post_data', [ $this, 'customCSS' ], PHP_INT_MAX, 2 );
		add_filter( 'wp_insert_attachment_data', [ $this, 'customCSS' ], PHP_INT_MAX, 2 );
	}

	// Custom CSS: as in WordPress itself, only users with edit_css can add or change it. For everyone else the post keeps the CSS it has.
	public function customCSS( $data, $postarr ){
		if ( false === strpos( $data['post_content'], 'wp:table-of-content-block/' ) || current_user_can( 'edit_css' ) ) {
			return $data;
		}

		// The CSS of each table in a post. WordPress saves ">" as "&gt;" for these users, so CSS is compared in that form.
		$css_of = function( $content ) {
			$list = [];
			traverse_and_serialize_blocks( parse_blocks( $content ), function( $block ) use ( &$list ) {
				$css = $block['attrs']['advanced']['css'] ?? '';

				if ( 'table-of-content-block/table-of-content' === $block['blockName'] && $css && is_string( $css ) ) {
					$list[ wp_kses( $css, 'post' ) ] = $css;
				}
			} );

			return $list;
		};

		$post_id = 'revision' === $data['post_type'] ? $data['post_parent'] : ( $postarr['ID'] ?? 0 );
		$content = wp_unslash( $data['post_content'] );
		$saved   = $css_of( $post_id ? get_post( $post_id )->post_content ?? '' : '' );
		$changed = array_diff_key( $saved, $css_of( $content ) );

		$data['post_content'] = wp_slash( traverse_and_serialize_blocks( parse_blocks( $content ), function( &$block ) use ( $saved, &$changed ) {
			$css = $block['attrs']['advanced']['css'] ?? '';

			if ( 'table-of-content-block/table-of-content' !== $block['blockName'] || ! $css ) {
				return;
			}

			// Changed CSS goes back to what was saved, new CSS is left out
			$css = is_string( $css ) ? $saved[ wp_kses( $css, 'post' ) ] ?? array_shift( $changed ) : null;

			if ( $css ) {
				$block['attrs']['advanced']['css'] = $css;
			} else {
				unset( $block['attrs']['advanced']['css'] );
			}
		} ) );

		return $data;
	}
}

new TBCNB_Custom_CSS();
