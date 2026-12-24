<?php

if (! defined('ABSPATH')) {
    exit;
}

if (!class_exists('BPluginsFSLite')) {
    require_once(dirname(__FILE__) . '/require.php');

    class BPluginsFSLite
    {

        protected $file = null;
        public $prefix = '';
        protected $config =  null;
        protected $__FILE__ = __FILE__;
        private $lc = null;

        function __construct($config = [])
        {
            $this->__FILE__ = $config['__FILE__'];
            $this->config = (object) $config;
            $this->prefix = $this->config->prefix ?? $this->config->slug;

            if (\is_admin()) {
                new FSActivate($this->config, $this->__FILE__);
            }
        }

        public function can_use_premium_feature()
        {
            return $this->is_premium();
        }

        public function is_premium()
        {
            return $this->lc->isPipe ?? false;
        }

        public function uninstall_plugin()
        {
            deactivate_plugins(plugin_basename($this->__FILE__));
        }

        function can_use_premium_code()
        {
            return $this->is_premium();
        }

        function can_use_premium_code__premium_only()
        {
            return $this->is_premium();
        }

        function is__premium_only()
        {
            return $this->is_premium();
        }

        // Does nothing: one copy of a plugin must not deactivate another. Kept because plugins that share this class may call it.
        function set_basename($is_premium, $__FILE__)
        {
        }
    }
}


if (!function_exists('fs_lite_dynamic_init')) {
    function fs_lite_dynamic_init($module)
    {
        try {
            if (function_exists('fs_dynamic_init')) {
                return fs_dynamic_init($module);
            }

            $caller = debug_backtrace(DEBUG_BACKTRACE_IGNORE_ARGS, 1); // phpcs:ignore -- Finds the plugin file that called this function.

            if (isset($caller[0]['file'])) {
                $module['__FILE__'] = $caller[0]['file'];
            }

            if (!isset($module['__FILE__'])) {
                throw new Error("No __FILE__");
            }



            $fs = new BPluginsFSLite($module);
            return $fs;
        } catch (\Throwable $th) {
            throw $th;
        }
    }
}
