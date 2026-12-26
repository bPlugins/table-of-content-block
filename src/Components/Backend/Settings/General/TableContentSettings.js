import { PanelBody, PanelRow, SelectControl, TextControl } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import { Label } from "../../../../../../bpl-tools/Components";
import { bullets } from "../../../../utils/commonOptions";
import { htmlTags, markups, themes } from "../../../../utils/options";
import IconPicker from "../../Panel/IconPicker/IconPicker";
import SelectTokenField from "../../Panel/SelectTokenField/SelectTokenField";
import { ToggleControl } from "@wordpress/components";

const TableContentSettings = ({ attributes, setAttributes }) => {
  const { title, theme, markup, tagName, isNested=false, isHighlight=false } = attributes;
  const tagOptions = [{ label: "H1", value: "h1" }, { label: "H2", value: "h2" }, { label: "H3", value: "h3" }, { label: "H4", value: "h4" }, { label: "H5", value: "h5" }, { label: "H6", value: "h6" }]
  return (
    <PanelBody className="bPlPanelBody" title={__("Table of Contents", "table-of-content-block")} initialOpen={true}>
      <TextControl label={__("Title", "table-of-content-block")} value={title.text} onChange={(value) => setAttributes({ title: { ...title, text: value } })} />

      <PanelRow className="bPlMT20">
        <Label className="">{__("Title Tag", "table-of-content-block")}</Label>
        <SelectControl value={title.tag} onChange={(value) => setAttributes({ title: { ...title, tag: value } })} options={htmlTags} />
      </PanelRow>

      <Label>{__("Anchors By Tags", "table-of-content-block")}</Label>
      <SelectTokenField options={tagOptions} value={tagName} onChange={(value) => setAttributes({ tagName: value })} />
      
      <br />
      <ToggleControl help={__("Headings are displayed in a hierarchical structure.", "table-of-content-block")} label={__("Enable Nesting", "table-of-content-block")} checked={isNested} onChange={(value) => setAttributes({ isNested: value })} />
      <ToggleControl className="bPlMT20" help={__("While a visitor scrolls, the link of the section on the screen gets the hover color.", "table-of-content-block")} label={__("Highlight Current Section", "table-of-content-block")} checked={isHighlight} onChange={(value) => setAttributes({ isHighlight: value })} />

      <PanelRow className="bPlMT20">
        <Label className="">{__("Theme", "table-of-content-block")}</Label>
        <SelectControl value={theme} onChange={(value) => setAttributes({ theme: value })} options={themes} />
      </PanelRow>

      {"default" === theme && (
        <>
          <PanelRow className="bPlMT20">
            <Label className="">{__("Markup view", "table-of-content-block")}</Label>
            <SelectControl value={markup.view} options={markups} onChange={(value) => setAttributes({ markup: { ...markup, view: value, icon: value === "disc" && "fa-solid fa-circle" } })} />
          </PanelRow>

          {markup.view === "disc" && (
            <IconPicker icons={bullets} label={__("Icon", "table-of-content-block")} renderFunction={(value) => setAttributes({ markup: { ...markup, icon: value, view: value === "decimal" ? "decimal" : "disc", }, })} value={markup.icon} default={"decimal"} />
          )}
        </>
      )}
    </PanelBody>
  );
};

export default TableContentSettings;
