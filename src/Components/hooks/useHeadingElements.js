import { useDispatch } from '@wordpress/data';
import { useCallback, useEffect, useState } from 'react';

const useHeadingElements = ({ headings, tagName, title }, setAttributes, titleHeadingSl, blockWrapper) => {
  const [savedElements, setSavedElements] = useState(headings);
  const { __unstableMarkNextChangeAsNotPersistent } = useDispatch('core/block-editor');

  const doc = blockWrapper?.ownerDocument || blockWrapper || document;
  const processHeadingElement = useCallback((headingElement) => {
    if (headingElement.className === titleHeadingSl) return null;

    return {
      contents: headingElement.textContent,
      tag: headingElement.tagName,
      id: headingElement.querySelector(
        ':scope > span[id^="bppb-heading-anchor-"]'
      )?.getAttribute('id'),
    };
  }, []);

  const addAnchorsToHeadings = useCallback((headingElements) => {
    Array.from(headingElements).forEach((headingElement, index) => {
      if (headingElement.className == titleHeadingSl) return;
      const id = `bppb-heading-anchor-${index}`;
      const anchors = Array.from(headingElement.querySelectorAll(':scope > span[id^="bppb-heading-anchor-"]'));
      anchors.filter(anchor => anchor.id !== id).forEach(anchor => anchor.remove());

      if (!anchors.some(anchor => anchor.id === id)) {
        const span = doc?.createElement("span");
        span.setAttribute("id", id);
        headingElement.insertAdjacentElement("afterbegin", span);
      }
    });
  }, []);

  useEffect(() => {
    // The same headings are not saved a second time
    const save = (elements) => setSavedElements((saved) => JSON.stringify(saved) === JSON.stringify(elements) ? saved : elements);

    const fetchAndProcessHeadings = () => {
      const root = doc?.querySelector(".wp-block-post-content");
      if (!root && !blockWrapper) return;
      const headingElements = tagName.length ? root?.querySelectorAll(tagName.join(", ")) : [];
      if (!headingElements?.length) {
        save([]);
        return;
      }

      // First the anchors: each saved heading keeps the id of its anchor
      addAnchorsToHeadings(headingElements);

      const elements = Array.from(headingElements)
        .map(processHeadingElement)
        .filter(Boolean);

      save(elements);
    };

    fetchAndProcessHeadings();
  }, [tagName, title.tag, title.text, processHeadingElement, addAnchorsToHeadings, blockWrapper]);

  // The list belongs to the change of the headings that caused it: undo and redo take both in one step
  useEffect(() => {
    if (savedElements !== headings) {
      __unstableMarkNextChangeAsNotPersistent();
      setAttributes({ headings: savedElements });
    }
  }, [savedElements]);

  return { savedElements };
};

export default useHeadingElements;