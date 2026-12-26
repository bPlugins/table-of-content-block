import ListFront from "./ListFront";
import SliderFront from "./SliderFront";
import TableFront from "./TableFront";
import TimelineFront from "./TimelineFront";

const TableOfContent = ({ attributes: saved, id }) => {
  // Former versions saved some headings without an id. Each of them gets its own here, so its link is not "#undefined"
  const headings = saved.headings?.map((heading, index) => heading.id ? heading : { ...heading, id: `bppb-heading-anchor-x${index}` });
  const attributes = { ...saved, headings };

  switch (saved.theme) {
    case "slide":
      return <SliderFront attributes={attributes} id={id} />;
    case "timeline":
      return <TimelineFront attributes={attributes} id={id} />;
    case "list":
      return <ListFront attributes={attributes} id={id} />;
    default:
      return <TableFront attributes={attributes} id={id} />;
  }

};
export default TableOfContent;
