import { PanelBody, RangeControl, ToggleControl } from "@wordpress/components";
import { compose } from "@wordpress/compose";
import { withSelect } from "@wordpress/data";
import { __ } from "@wordpress/i18n";
import { Fragment } from "react";
import { BoxControl, ColorControl, Device } from "../../../../../../bpl-tools/Components";
import { updateData } from "../../../../../../bpl-tools/utils/functions";
import RangeUnitControl from "../../Panel/RangeUnitControl/RangeUnitControl";
import { Tab } from "../../Panel/Tab/Tab";

const DefaultHeaderStyle = ({ attributes, setAttributes, device }) => {
  const { header, boxList, markup } = attributes;
  return (
    <Fragment>
      <PanelBody  className="bPlPanelBody" title={__("Header", "table-of-content-block")} initialOpen={true}>
        <ColorControl
          label={__("Background Color", "table-of-content-block")}
          value={header.bgColor}
          colors={[
            { name: "red", color: "#f00" },
            { name: "white", color: "#fff" },
            { name: "blue", color: "#00f" },
          ]}
          onChange={(value) =>
            setAttributes({
              header: updateData(header, value, "bgColor"),
            })
          }
        />
        <ColorControl
          label={__("Text Color", "table-of-content-block")}
          value={header.txtColor}
          colors={[
            { name: "red", color: "#f00" },
            { name: "white", color: "#fff" },
            { name: "blue", color: "#00f" },
          ]}
          onChange={(value) =>
            setAttributes({
              header: updateData(header, value, "txtColor"),
            })
          }
        />
        <ColorControl
          label={__("Icon Color", "table-of-content-block")}
          value={header.iconColor}
          colors={[
            { name: "red", color: "#f00" },
            { name: "white", color: "#fff" },
            { name: "blue", color: "#00f" },
          ]}
          onChange={(value) =>
            setAttributes({
              header: updateData(header, value, "iconColor"),
            })
          }
        />
        <RangeControl
          label={__("Separator Width", "table-of-content-block")}
          value={header.separatorWidth}
          onChange={(value) =>
            setAttributes({
              header: updateData(header, value, "separatorWidth"),
            })
          }
          min={0}
          max={100}
          step={1}
        />
        <ColorControl
          label={__("Separator Color", "table-of-content-block")}
          value={header.separatorColor}
          defaults="#ccc"
          colors={[
            { name: "red", color: "#f00" },
            { name: "white", color: "#fff" },
            { name: "blue", color: "#00f" },
          ]}
          onChange={(value) =>
            setAttributes({
              header: updateData(header, value, "separatorColor"),
            })
          }
        />
      </PanelBody>

      <PanelBody className="bPlPanelBody"  title={__("List Item", "table-of-content-block")} initialOpen={false}>
        <div style={{ marginTop: "10px" }} className="tbcnb-panel-position">
          <Device className="tbcnb-device-position" style={{ left: "60px", top: "0px" }} />
          <BoxControl
            label={__("Padding", "table-of-content-block")}
            values={boxList.padding[device]}
            resetValues={{
              top: "0px",
              left: "20px",
              right: "0px",
              bottom: "0px",
            }}
            onChange={(value) =>
              setAttributes({
                boxList: updateData(boxList, value, "padding", device),
              })
            }
          />
        </div>

        <div style={{ marginTop: "10px" }} className="tbcnb-panel-position">
          <Device className="tbcnb-device-position" style={{ left: "80px", top: "0px" }} />
          <RangeControl
            label={__("Max Height", "table-of-content-block")}
            value={boxList.maxHeight[device]}
            onChange={(value) =>
              setAttributes({
                boxList: updateData(boxList, value, "maxHeight", device),
              })
            }
            min={0}
            max={1000}
            step={1}
          />
        </div>

        <Tab
          options={[{ label: __("Normal", "table-of-content-block"), value: "normal" }, { label: __("Hover", "table-of-content-block"), value: "hover" }]}
          value={boxList.txtStyle}
          onChange={(val) =>
            setAttributes({
              boxList: { ...boxList, txtStyle: val },
            })
          }
        />
        {boxList.txtStyle === "normal" ? (
          <>
            <ColorControl
              label={__("Text Color", "table-of-content-block")}
              value={boxList.nTxtColor}
              colors={[
                { name: "red", color: "#f00" },
                { name: "white", color: "#fff" },
                { name: "blue", color: "#00f" },
              ]}
              onChange={(value) =>
                setAttributes({
                  boxList: { ...boxList, nTxtColor: value },
                })
              }
            />
            <div style={{ marginTop: "10px" }}>
              <ToggleControl
                label={__("Underline", "table-of-content-block")}
                checked={boxList.nTxtDecoration}
                onChange={(value) =>
                  setAttributes({
                    boxList: {
                      ...boxList,
                      nTxtDecoration: value,
                    },
                  })
                }
              />
            </div>
          </>
        ) : (
          <>
            <ColorControl
              label={__("Text Color", "table-of-content-block")}
              value={boxList.hTxtColor}
              colors={[
                { name: "red", color: "#f00" },
                { name: "white", color: "#fff" },
                { name: "blue", color: "#00f" },
              ]}
              onChange={(value) =>
                setAttributes({
                  boxList: { ...boxList, hTxtColor: value },
                })
              }
            />
            <div style={{ marginTop: "10px" }}>
              <ToggleControl
                label={__("Underline", "table-of-content-block")}
                checked={boxList.hTxtDecoration}
                onChange={(value) =>
                  setAttributes({
                    boxList: {
                      ...boxList,
                      hTxtDecoration: value,
                    },
                  })
                }
              />
            </div>
          </>
        )}
        <div
          style={{
            borderTop: "1px solid #ccc",
            margin: "15px 0",
            paddingTop: "10px",
          }}
        >
          <strong>{__("Marker", "table-of-content-block")}</strong>
        </div>
        <ColorControl
          label={__("Color", "table-of-content-block")}
          value={markup.color}
          colors={[
            { name: "red", color: "#f00" },
            { name: "white", color: "#fff" },
            { name: "blue", color: "#00f" },
          ]}
          onChange={(value) =>
            setAttributes({
              markup: { ...updateData(markup, value, "color"), isStyled: true },
            })
          }
        />
        <div style={{ marginTop: "10px" }}>
          <div style={{ marginTop: "10px" }} className="tbcnb-panel-position">
            <Device className="tbcnb-device-position" />
            <RangeUnitControl
              label={__("Size", "table-of-content-block")}
              value={markup.markupSize[device]}
              min={0}
              step={1}
              max={markup.markupSize[device].includes("px") ? 50 : 100}
              onChange={(value) =>
                setAttributes({
                  markup: { ...updateData(markup, value, "markupSize", device), isStyled: true },
                })
              }
            />
          </div>
        </div>
      </PanelBody>
    </Fragment>
  );
};

export default compose(
  withSelect((select) => {
    const { getDeviceType } = select('core/editor');

    return {
      device: getDeviceType()?.toLowerCase(),
    };
  })
)(DefaultHeaderStyle);