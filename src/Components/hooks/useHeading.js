import { useCallback, useEffect, useRef } from 'react';

// WordPress prints the quotes, dashes, dots and spaces of a heading in another way than the editor saved them
const headingKey = (tag, text) => {
  const plain = String(text ?? '').toLowerCase().replace(/×/g, 'x').replace(/[\s'"`‘’‚“”„«»′″.…–—-]+/g, '');

  return `${tag} ${plain}`;
};

// Moves an anchor into its heading
const placeAnchor = (id, heading) => {
  if (!heading) return;

  let anchor = document.getElementById(id);
  while (anchor && !heading.contains(anchor)) {
    anchor.removeAttribute("id");
    anchor = document.getElementById(id);
  }

  if (!anchor) {
    const span = document.createElement("span");
    span.setAttribute("id", id);
    heading.insertAdjacentElement("afterbegin", span);
  }
};

const useHeading = ({ tagName, headings, isHighlight }, setActive) => {
  // The heading of the clicked link, and how near the page has come to it
  const clicked = useRef(null);

  // The heading on the page of each saved heading. In older posts an anchor can be in another heading, so the text counts too
  const findHeadings = useCallback(() => {
    // Every "Anchors By Tags" entry was removed: nothing to look for
    if (!tagName.length) return [];

    const onPage = Array.from(document.body.querySelectorAll(tagName.join(", ")), (element) => ({ element, key: headingKey(element.tagName, element.textContent) }));
    const count = {};

    return headings.map(({ id, tag, contents }) => {
      const key = headingKey(tag, contents);
      const same = onPage.filter((heading) => heading.key === key).map(({ element }) => element);
      // Headings with the same text belong together in the same order
      const nth = count[key] = (count[key] ?? -1) + 1;

      return same.find((element) => element.contains(document.getElementById(id))) || same[nth] || same[0];
    });
  }, [tagName, headings]);

  // Looks again at every click: another table on the page can use the same ids, and a script can redraw a heading
  const scrollToHeading = useCallback(({ id, tag, contents }) => {
    const index = headings.findIndex((heading) => heading.id === id && heading.tag === tag && heading.contents === contents);
    const heading = findHeadings()[index];

    clicked.current = { heading, nearest: Infinity };
    placeAnchor(id, heading);
    // utils/smoothScroll.js replaces this scroll, unless another script has stopped the click
    heading?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }, [headings, findHeadings]);

  const handleUrlHash = useCallback(() => {
    const url = window.location.hash;
    // Only this block's own links: any other hash belongs to the page
    if (!/^#bppb-heading-anchor-x?\d+$/.test(url)) return;

    setTimeout(() => {
      document.querySelector(`.wp-block-table-of-content-block-table-of-content [href='${url}']`)?.click();
    }, 1000);
  }, []);

  useEffect(() => {
    findHeadings().forEach((heading, index) => placeAnchor(headings[index].id, heading));
    handleUrlHash();
  }, [headings, findHeadings, handleUrlHash]);

  // "Highlight Current Section": the current heading is the last one above a line. The line is a quarter of the screen from the top,
  // and goes down to the bottom while the last part of the page scrolls, so the last headings get their turn too.
  useEffect(() => {
    if (!isHighlight) return;

    let onPage = findHeadings();
    let frame;

    const highlight = () => {
      if (clicked.current) {
        // A script can scroll the page too (a "back to top" button, for example): then it moves away from the clicked heading
        const distance = Math.abs(clicked.current.heading?.getBoundingClientRect().top ?? 0);
        clicked.current.nearest = Math.min(clicked.current.nearest, distance);
        if (distance <= clicked.current.nearest + window.innerHeight / 4) return;

        clicked.current = null;
      }

      if (onPage.some((heading) => heading && !heading.isConnected)) onPage = findHeadings();

      const height = window.innerHeight;
      const length = document.documentElement.scrollHeight - height;
      const end = Math.max(0, 1 - (length - window.scrollY) / Math.min(height, length)) || 0;
      const line = height * (0.25 + 0.75 * end);
      // A hidden heading (in a closed tab, for example) has no box
      const index = onPage.reduce((last, heading, i) => heading?.getClientRects().length && heading.getBoundingClientRect().top <= line ? i : last, -1);

      setActive(headings[index]?.id, index);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(highlight);
    };

    // A clicked link stays highlighted until the visitor scrolls again
    const onVisitor = () => {
      clicked.current = null;
    };
    const visitorEvents = ['wheel', 'touchmove', 'keydown', 'pointerdown'];

    highlight();
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    visitorEvents.forEach((name) => window.addEventListener(name, onVisitor, { capture: true, passive: true }));

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll, { capture: true });
      visitorEvents.forEach((name) => window.removeEventListener(name, onVisitor, { capture: true }));
    };
  }, [isHighlight, headings, findHeadings]);

  return { scrollToHeading }
};

export default useHeading;
