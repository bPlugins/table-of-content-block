import { PanelBody, ToggleControl } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import React, { Fragment } from "react";
import IconPicker from "../../Panel/IconPicker/IconPicker";
import { collapseIcons, expandIcons } from "../../../../utils/commonOptions";

const DefaultSettings = ({ attributes, setAttributes }) => {
  const { minimize } = attributes;
  return (
    <PanelBody className="bPlPanelBody" title={__("Settings", "table-of-content-block")} initialOpen={false}>
      <ToggleControl label={__("Minimize Box", "table-of-content-block")} checked={minimize.toggle} onChange={(value) => setAttributes({ minimize: { ...minimize, toggle: value } })} />
      {minimize.toggle && (
        <Fragment>
          <IconPicker
            icons={expandIcons}
            default={"fa-solid fa-chevron-down"}
            label={__("Expand Icon", "table-of-content-block")}
            value={minimize.expandIcon}
            renderFunction={(value) =>
              setAttributes({
                minimize: { ...minimize, expandIcon: value },
              })
            }
          />
          <div className="mt10">
            <IconPicker
              icons={collapseIcons}
              default={"fa-solid fa-chevron-up"}
              label={__("Collapse Icon", "table-of-content-block")}
              value={minimize.collapseIcon}
              renderFunction={(value) =>
                setAttributes({
                  minimize: {
                    ...minimize,
                    collapseIcon: value,
                  },
                })
              }
            />
          </div>
        </Fragment>
      )}
    </PanelBody>
  );
};

export default DefaultSettings;
