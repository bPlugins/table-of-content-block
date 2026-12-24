<?php

if (! defined('ABSPATH')) {
    exit;
}

if (!class_exists('FSActivate')) {
class FSActivate extends FS_Lite
{

    protected $url = 'https://api.bplugins.com/wp-json/data/v1/accept-data';
    protected $freemius_install_form_action = 'https://wp.freemius.com/action/service/user/install/';
    protected $status = false;
    protected $nonce = null;
    protected $last_check = null;
    protected $marketing_allowed = false;
    protected static $_instance = null;
    protected $email = null;

    function __construct($config, $__FILE__)
    {
        parent::__construct($config, $__FILE__);
        $this->register();
    }

    private function register()
    {
        $this->status = get_option("$this->prefix-opt_in", false);
        $this->last_check = get_option("$this->prefix-info-check", time() - 1);
        $this->marketing_allowed = get_option("$this->prefix-marketing-allowed", false);

        add_filter("plugin_action_links_$this->base_name", [$this, 'opt_in_button']);
        add_action('admin_init', [$this, 'redirect_after_activation']);
        add_action('admin_enqueue_scripts', [$this, 'enqueue_assets']);

        if (!$this->status) {
            add_action('admin_menu', [$this, 'add_opt_in_menu'], 10, 2);
        }

        register_activation_hook($this->__FILE__, [&$this, '_activate_plugin_hook']);

        add_action('admin_footer', [$this, 'opt_in_modal']);

        add_action('wp_ajax_bsdk_fetch_info_' . $this->config->id, [$this, 'fetch_info']);
        add_action('wp_ajax_fs_init', [$this, 'fs_init']);
        add_action('wp_ajax_fs_notice_dismiss_' . $this->config->slug, [$this, 'fs_notice_dismiss']);
        add_action('admin_notices', [$this, 'fs_admin_notice']);

        register_deactivation_hook($this->__FILE__, [&$this, '_deactivate_plugin_hook']);
    }


    // The opt-in is for administrators only: its AJAX actions change the site's Freemius account
    private function verify_ajax_request()
    {
        $nonce = isset($_POST['nonce']) ? sanitize_text_field(wp_unslash($_POST['nonce'])) : '';
        if (!current_user_can('manage_options') || !wp_verify_nonce($nonce, 'wp_ajax')) {
            wp_send_json_error(null, 403);
        }
    }

    // Freemius keys may contain characters that sanitize_text_field() removes (<, %), so only spaces and control characters go
    private function sanitize_fs_key($value)
    {
        return is_string($value) ? preg_replace('/[^\x21-\x7E]/', '', $value) : '';
    }

    private function get_pending_notice()
    {
        $fs_accounts = $this->get_fs_accounts();
        $notice = $fs_accounts['admin_notices'][$this->config->slug]['activation_pending'] ?? [];
        return is_array($notice) && !empty($notice['message']) ? $notice : [];
    }

    function fs_admin_notice()
    {
        $notice = $this->get_pending_notice();
        if (!$notice || !current_user_can('manage_options')) {
            return;
        }

        echo "<div class='fs_notice_board' data-nonce='" . esc_attr(wp_create_nonce('wp_ajax')) . "' data-slug='" . esc_attr($this->config->slug) . "' data-notice='" . esc_attr(wp_json_encode($notice)) . "'></div>";
    }

    function fs_notice_dismiss()
    {
        $this->verify_ajax_request();

        $fs_accounts = $this->get_fs_accounts();
        unset($fs_accounts['admin_notices'][$this->config->slug]['activation_pending']);
        update_option('fs_lite_accounts', $fs_accounts);
        wp_send_json_success('notice dismissed ' . $this->config->slug);
    }

    function fs_init()
    {
        $this->verify_ajax_request();

        // phpcs:disable WordPress.Security.NonceVerification.Missing -- Verified in verify_ajax_request().
        // phpcs:disable WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- Each value is sanitized by its own type below.
        $raw_info = isset($_POST['info']) && is_array($_POST['info']) ? wp_unslash($_POST['info']) : [];
        $raw_site = isset($_POST['site']) && is_array($_POST['site']) ? wp_unslash($_POST['site']) : [];
        // phpcs:enable

        // Every plugin's instance hooks wp_ajax_fs_init: leave another plugin's request to that plugin's instance
        $fs_action = sanitize_key($raw_info['fs_action'] ?? '');
        if (!in_array($fs_action, [$this->config->slug . '_activate_new', $this->config->slug . '_skip_activation'], true)) {
            return;
        }

        $user_id = absint($raw_info['user_id'] ?? 0);
        $is_pending = 'true' === sanitize_key($raw_info['pending_activation'] ?? '');
        $is_skip = 'true' === sanitize_key($raw_info['is_skip_activation'] ?? '');

        // Activation data comes from the Freemius return URL, which carries the nonce created in extend_config()
        if (($user_id || $is_pending) && !wp_verify_nonce(sanitize_text_field($raw_info['_wpnonce'] ?? ''), $this->config->slug . '_activate_new')) {
            wp_send_json_error(null, 403);
        }

        try {
            $fs_accounts = $this->get_fs_accounts();

            if ($is_skip) {
                $site = $this->get_data();
                if (is_object($site) && !empty($site->secret_key) && !empty($site->public_key)) {
                    unset($fs_accounts['plugin_data'][$this->config->slug]['is_anonymous']);
                } else {
                    $fs_accounts['plugin_data'][$this->config->slug]['is_anonymous'] = ['is' => true];
                }
            } else {
                if ($user_id) {
                    $user_api = new Freemius_Lite('user', $user_id, $this->sanitize_fs_key($raw_info['user_public_key'] ?? ''), $this->sanitize_fs_key($raw_info['user_secret_key'] ?? ''));
                    $site = (object) [
                        'install_id' => absint($raw_site['install_id'] ?? 0),
                        'id' => absint($raw_site['id'] ?? 0),
                        'plan_id' => absint($raw_site['plan_id'] ?? 0),
                        'public_key' => $this->sanitize_fs_key($raw_site['public_key'] ?? ''),
                        'secret_key' => $this->sanitize_fs_key($raw_site['secret_key'] ?? ''),
                    ];
                    $user_data = (array) $user_api->FS_Api('');
                    $fs_accounts = $this->get_fs_accounts($user_id, $user_data, $site);
                    unset($fs_accounts['admin_notices'][$this->config->slug]['activation_pending']);
                } else if ($is_pending) {
                    // Written here, not taken from the request
                    $fs_accounts['admin_notices'][$this->config->slug] = [
                        'activation_pending' => [
                            'title' => 'Thanks!',
                            'message' => sprintf('You should receive a confirmation email for %1$s to your mailbox at %2$s. Please make sure you click the button in that email to complete the opt-in.', $this->plugin_name, wp_get_current_user()->user_email),
                        ],
                    ];
                }
                unset($fs_accounts['plugin_data'][$this->config->slug]['is_anonymous']);
            }
            update_option('fs_lite_accounts', $fs_accounts);
            // Only what the script needs to redirect: $fs_accounts holds the secret keys
            wp_send_json_success(['config' => ['menu' => $this->config->menu ?? []], 'admin_url' => admin_url()]);
        } catch (\Throwable $th) {
            wp_send_json_error($th->getMessage());
        }
    }

    function _deactivate_plugin_hook()
    {
        $api = $this->event_hook();
        if ($api) {
            $api->plugin_deactivated('?sdk_ver=' . self::FS_VERSION . '&url=' . site_url(), $this->get_anonymous_id());
        }
    }

    function _activate_plugin_hook()
    {
        // Opens the opt-in screen once, on the next admin page (redirect_after_activation)
        set_transient("$this->prefix-activation-redirect", 1, 30);

        $api = $this->event_hook(true);
        if ($api) {
            $api->plugin_activated('', $this->get_anonymous_id(), $this->version);
        }
    }

    // Does nothing. Former versions registered this as the uninstall callback, and WordPress still calls it on those sites
    static function _uninstall_plugin()
    {
    }

    function event_hook($is_active = false)
    {
        $site = $this->get_data();
        $plugin_data = $this->get_data('plugin_data');
        if (!$site || !is_object($site) || get_class($site) === '__PHP_Incomplete_Class') {
            return false;
        }
        $site->is_active = $is_active;
        $this->update_store('sites', $site);

        if (!isset($plugin_data->is_site_tracking_allowed) ||  !$plugin_data->is_site_tracking_allowed) {
            return false;
        }

        $api = new Freemius_Lite('install', $site->id, $site->public_key, $site->secret_key);
        return $api;
    }

    function fetch_info()
    {
        $this->verify_ajax_request();

        unset($this->config->__FILE__);
        // phpcs:disable WordPress.Security.NonceVerification.Missing -- Verified in verify_ajax_request().
        $thread = isset($_POST['thread']) ? sanitize_key($_POST['thread']) : '';
        if ($thread === "permission_update") {
            $api = new Freemius_Lite();
            $permissions = isset($_POST['permissions']) ? sanitize_key($_POST['permissions']) : '';
            $is_enabled = isset($_POST['is_enabled']) && 'true' === sanitize_key($_POST['is_enabled']);
            // phpcs:enable
            if (!in_array($permissions, ['user', 'site', 'extensions'], true)) {
                wp_send_json_error();
            }
            $fs_accounts = $this->get_fs_accounts();
            $result = $api->permission_update($fs_accounts, $this->config, compact('permissions', 'is_enabled'));
            if (empty($result['success'])) {
                wp_send_json_error($result['message'] ?? null);
            }
        }

        wp_send_json_success(wp_parse_args(wp_parse_args($this->extend_config(), []), (array) $this->config));
    }

    function extend_config()
    {
        if (!$this->version) {
            return;
        }
        global $wp_version;
        $user = wp_get_current_user();
        $type = isset($_POST['type']) ? sanitize_key($_POST['type']) : 'form'; // phpcs:ignore WordPress.Security.NonceVerification.Missing -- Verified in verify_ajax_request().
        $plugin_data = [];

        if ($type === 'modal') {
            $fs_accounts = get_option('fs_lite_accounts', []);
            if (isset($fs_accounts['plugin_data'][$this->config->slug])) {
                $plugin_data = $fs_accounts['plugin_data'][$this->config->slug];
            }
        }

        return [
            'freemius_form_action' => $this->freemius_install_form_action,
            'uid' => $this->get_anonymous_id(),
            'platform_version' => $wp_version,
            'programming_language_version' => phpversion(),
            'user_email' =>  $user->user_email,
            'plugin_version' => $this->version,
            'site_name' => get_bloginfo('name'),
            'admin_url' => admin_url(),
            'site_url' => site_url(),
            'nonce' => wp_create_nonce($this->config->slug . '_activate_new'),
            'is_marketing_allowed' => $this->marketing_allowed,
            'user_first_name' => $user->user_firstname,
            'user_last_name' => $user->user_lastname,
            'plugin_name' => $this->plugin_name,
            'data' => $plugin_data
        ];
    }

    // The page where the administrator may opt in, opened once: after the first activation
    function redirect_after_activation()
    {
        if (!get_transient("$this->prefix-activation-redirect") || wp_doing_ajax() || is_network_admin() || !current_user_can('manage_options')) {
            return;
        }
        delete_transient("$this->prefix-activation-redirect");

        // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Only tells that several plugins were activated at once.
        if (isset($_GET['activate-multi']) || $this->status || get_option("$this->prefix-redirect", false)) {
            return;
        }
        update_option("$this->prefix-redirect", true);

        wp_safe_redirect(admin_url('admin.php?page=' . dirname($this->base_name) . '-opt-in'));
        exit;
    }

                function opt_in_button($links)
                {
                    if (!current_user_can('manage_options')) {
                        return $links;
                    }

                    $classes = "optInBtn ";
                    $this->marketing_allowed = $this->get_is_all_tracking_allowed();
                    if ($this->marketing_allowed !== null) {
                        $classes .= $this->config->slug;
                    }

                    $opt_in_link =  admin_url("admin.php?page=" . dirname($this->base_name) . '-opt-in');

                    $settings_link = '<a href="' . esc_url($opt_in_link) . '" class="' . esc_attr($classes) . '" id="' . esc_attr($this->prefix) . 'OptInBtn" data-status="' . esc_attr($this->marketing_allowed ? 'agree' : 'not-allowed') . '">' . esc_html($this->marketing_allowed ? 'Opt Out' : 'Opt In') . '</a>';

                    array_unshift($links, $settings_link);
                    return $links;
                }

                function add_opt_in_menu()
                {
                    add_submenu_page('welcome', $this->plugin_name, $this->plugin_name, 'manage_options', dirname($this->base_name) . '-opt-in', [$this, 'opt_in_form']);
                }

                function opt_in_form()
                {
                    update_option("$this->prefix-redirect", true);
                    $this->initialize_fs_accounts();
                        ?>

        <div
            data-nonce="<?php echo esc_attr(wp_create_nonce('wp_ajax')) ?>"
            data-plugin-id="<?php echo esc_attr($this->config->id) ?>"
            data-slug="<?php echo esc_attr($this->config->slug) ?>"
            id="<?php echo esc_attr($this->prefix); ?>OptInForm">
        </div>
        <?php
                }

                function enqueue_assets($hook)
                {
                    if (!current_user_can('manage_options')) {
                        return;
                    }

                    $build_url = plugin_dir_url(plugin_dir_path(__DIR__)) . 'build/';

                    if ($this->get_pending_notice()) {
                        wp_enqueue_script("bsdk-admin-notice", $build_url . 'admin-notice.js', ['react', 'react-dom', 'wp-util'], $this->version, true);
                    }

                    if ($hook === 'plugins.php' || $hook === "admin_page_" . dirname($this->base_name) . '-opt-in') {
                        wp_enqueue_script("bsdk-opt-in", $build_url . 'opt-in-form.js', ['react', 'react-dom', 'wp-util'], $this->version, true);
                        wp_add_inline_script("bsdk-opt-in", sprintf("document.addEventListener('DOMContentLoaded', function () { bsdkOptInFormHandler(%s); });", wp_json_encode($this->prefix)));
                        wp_enqueue_style("bsdk-opt-in", $build_url . 'opt-in-form.css', [], $this->version);
                        wp_enqueue_style("bsdk-opt-in-style", $build_url . 'style-opt-in-form.css', [], $this->version);
                    }
                }

                function initialize_fs_accounts()
                {
                    $fs_accounts = $this->get_fs_accounts();
                    update_option('fs_lite_accounts', $fs_accounts);
                }

                function opt_in_modal()
                {
                    $screen = \get_current_screen();
                    if ($screen->base === 'plugins' && current_user_can('manage_options')) {
        ?>
            <div
                id="<?php echo esc_attr($this->prefix) ?>OptInModal"
                data-slug="<?php echo esc_attr($this->config->slug) ?>"
                data-nonce="<?php echo esc_attr(wp_create_nonce('wp_ajax')) ?>"
                data-plugin-id="<?php echo esc_attr($this->config->id) ?>">
            </div>
<?php
                    }
                }

                function get_is_all_tracking_allowed()
                {
                    $fs_accounts = $this->get_fs_accounts();
                    $plugin_data = (object) $fs_accounts['plugin_data'][$this->config->slug] ?? null;

                    if (
                        !$plugin_data ||
                        ($plugin_data->is_anonymous['is'] ?? false) ||
                        isset($fs_accounts['admin_notices'][$this->config->slug]['activation_pending'])
                    ) {
                        return null;
                    }

                    return $plugin_data->is_user_tracking_allowed &&
                        $plugin_data->is_site_tracking_allowed &&
                        $plugin_data->is_events_tracking_allowed &&
                        $plugin_data->is_extensions_tracking_allowed;
                }
            }
}
