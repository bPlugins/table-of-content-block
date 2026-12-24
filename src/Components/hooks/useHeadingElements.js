import { useCallback, useEffect, useState } from 'react';

const useHeadingElements = (tagName, titleTag, titleText, titleSl, titleHeadingSl, blockWrapper) => {
  const [content, setContent] = useState([]);
  const [savedElements, setSavedElements] = useState([]);

  const doc = blockWrapper?.ownerDocument || blockWrapper || document;
  const processHeadingElement = useCallback((headingElement) => {
    if (headingElement.className === titleHeadingSl) return null;

    // Remove all children except the first one
    // Array.from(headingElement.children).slice(1).forEach(child => child.remove());

    return {
      contents: headingElement.textContent,
      tag: headingElement.tagName,
      id: headingElement.querySelector(
        ':scope > span[id^="bppb-heading-anchor-"]'
      )?.getAttribute('id'),
    };
  }, []);

  // const addAnchorsToHeadings = useCallback((headingElements) => {
  //   Array.from(headingElements).forEach((headingElement, index) => {
  //     const span = document.createElement("span");
  //     span.setAttribute("id", `bppb-heading-anchor-${index}`);
  //     headingElement.insertAdjacentElement("afterbegin", span);
  //   });
  // }, []);

  // const addAnchorsToHeadings = useCallback((headingElements) => {
  //   const usedIds = new Set();

  //   const createUniqueId = (text) => {
  //     let base = `bppb-heading-anchor-${text
  //       .toLowerCase()
  //       .trim()
  //       .replace(/\s+/g, "-")
  //       .replace(/[^a-z0-9-]/g, "")}`;

  //     let unique = base;
  //     let count = 1;

  //     while (usedIds.has(unique)) {
  //       unique = `${base}-${count}`;
  //       count++;
  //     }

  //     usedIds.add(unique);
  //     return unique;
  //   };

  //   Array.from(headingElements).forEach((headingElement) => {
  //     if (headingElement.classList.contains(titleHeadingSl)) return;

  //     const existingAnchor = headingElement.querySelector(
  //       ':scope > span[id^="bppb-heading-anchor-"]'
  //     );

  //     if (!existingAnchor) {
  //       const span = document.createElement("span");
  //       span.id = createUniqueId(headingElement.textContent || "");
  //       span.setAttribute("contenteditable", "false");
  //       headingElement.insertAdjacentElement("afterbegin", span);
  //     }
  //   });
  // }, [titleHeadingSl]);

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
    const fetchAndProcessHeadings = () => {
      // Get heading blocks and find their DOM elements
      // const headingBlocks = blocks.filter(block => block.name === 'core/heading');
      // const headingElements = headingBlocks
      //   .map(block => {
      //     const blockElement = document.querySelector(`[data-block="${block.clientId}"]`);
      //     return blockElement?.matches(tagName.join(',')) ? blockElement : null;
      //   })
      //   .filter(Boolean);

      // if (!headingElements?.length) return;

      // // Process heading elements
      // const elements = headingElements
      //   .map(processHeadingElement)
      //   .filter(Boolean);
      // console.log(elements);
      // setSavedElements(elements);
      // addAnchorsToHeadings(headingElements);


      const root = doc?.querySelector(".wp-block-post-content");
      if (!root && !blockWrapper) return;
      const headingElements = tagName.length ? root?.querySelectorAll(tagName.join(", ")) : [];
      if (!headingElements?.length) {
        setSavedElements([]);
        setContent([]);
        return;
      }

      // First the anchors: each saved heading keeps the id of its anchor
      addAnchorsToHeadings(headingElements);

      const elements = Array.from(headingElements)
        .map(processHeadingElement)
        .filter(Boolean);

      setSavedElements(elements);

      setContent(headingElements);
    };

    fetchAndProcessHeadings();
  }, [tagName, titleTag, titleText, titleSl, processHeadingElement, addAnchorsToHeadings, blockWrapper]);

  return { savedElements, content };
};

export default useHeadingElements;