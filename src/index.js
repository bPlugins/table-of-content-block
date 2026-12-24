import { registerBlockType } from "@wordpress/blocks";

import metadata from "./block.json";
import Edit from "./Components/Backend/Edit";
import "./editor.scss";
import { blockIcon } from "./utils/icons";
import { setGoogleFonts } from "../../bpl-tools/utils/googleFonts";

// Dashboard > Settings > Load Google Fonts. table-of-content-block.php prints both values.
setGoogleFonts({ enabled: Boolean(window.tbcnbGoogleFonts), settingsUrl: window.tbcnbGoogleFontsUrl || "" });

registerBlockType(metadata, {
  icon:blockIcon,
  edit: Edit,
});
