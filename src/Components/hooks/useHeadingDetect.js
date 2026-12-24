import { useState, useEffect } from "react";
import { useSelect } from "@wordpress/data";

// Every heading of the post in order, also inside groups and columns
const listHeadings = (blocks) => blocks.flatMap(({ name, clientId, attributes, innerBlocks }) => [
  ...('core/heading' === name ? [`${clientId} ${attributes.level} ${attributes.content}`] : []),
  ...listHeadings(innerBlocks)
]);

// A text that changes whenever a heading is added, removed, moved or edited
export const useHeadingDetect = () => {
  const headings = useSelect((select) => listHeadings(select('core/block-editor').getBlocks()).join('\n'), []);
  const [detected, setDetected] = useState(headings);

  // One step later, so the headings are on the page when the block reads them
  useEffect(() => {
    setDetected(headings);
  }, [headings]);

  return detected;
};
