import { HelpPanel } from "../../../../../../bpl-tools/Components";
import DefaultSettings from "./DefaultSettings";
import TableContentSettings from "./TableContentSettings";

const General = (props) => {
  const { attributes, setAttributes } = props;
  const { theme } = attributes;
  return (
    <>
      <HelpPanel slug="table-of-content-block" />
      <TableContentSettings attributes={attributes} setAttributes={setAttributes} />
      {theme === "default" && <DefaultSettings attributes={attributes} setAttributes={setAttributes} />}
      {/* <StickySettings attributes={attributes} setAttributes={setAttributes} /> */}
    </>
  );
};
export default General;
