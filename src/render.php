<?php
if ( !defined( 'ABSPATH' ) ) { exit; }

$tbcnb_id = wp_unique_id( 'tbcnbBlock-' );

// Custom CSS goes to the view script from here and not in data-attributes: anyone who may write a post can type that markup.
if ( isset( $attributes['advanced']['css'] ) ) {
	if ( is_string( $attributes['advanced']['css'] ) && '' !== trim( $attributes['advanced']['css'] ) ) {
		wp_register_script( $tbcnb_id, false, [], TBCNB_VERSION, true );
		wp_enqueue_script( $tbcnb_id );
		wp_add_inline_script( $tbcnb_id, sprintf( 'window[%s] = %s;', wp_json_encode( $tbcnb_id . '-css' ), wp_json_encode( $attributes['advanced']['css'], JSON_HEX_TAG | JSON_HEX_AMP ) ) );
	}

	unset( $attributes['advanced']['css'] );
}

?>

<div <?php echo wp_kses_post(get_block_wrapper_attributes()); ?> id='<?php echo esc_attr( $tbcnb_id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'></div>