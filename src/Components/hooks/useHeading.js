import { useCallback, useEffect } from 'react';

const useHeading = (tagName, headings) => {
  const scrollToHeading = useCallback((targetText, tag) => {
    const root = document.body;
    const selectorString = tagName.join(", ");
    const headingsEl = root.querySelectorAll(selectorString);

    const targetHeading = Array.from(headingsEl).find(element => element.textContent.trim() === targetText.trim() && element.tagName === tag );
    if (targetHeading) {
      targetHeading.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, [tagName]);

  const processHeadings = useCallback(() => {
    const root = document.body;
    const selectorString = tagName.join(", ");
    const headingsEl = root.querySelectorAll(selectorString);
    Array.from(headingsEl).forEach((element) => {
      const currentHeading = headings.find((heading) => heading.tag === element.tagName && heading.contents?.trim() === element.textContent?.trim());
      if (currentHeading) {
        const hasExistingId = Array.from(element?.children).some(child => child.getAttribute("id")?.startsWith("bppb-heading-anchor-"));

        if (hasExistingId) return;
        const span = document.createElement("span");
        span.setAttribute("id", currentHeading.id);
        element.insertAdjacentElement("afterbegin", span);
      }
    });

  }, [tagName, headings]);

  const handleUrlHash = useCallback(() => {
    const url = window.location.hash;
    if (!url) return;

    setTimeout(() => {
      const activeSection = document.querySelector(`[href='${url}']`);
      activeSection?.click();
    }, 1000);
  }, []);

  useEffect(() => {
    processHeadings();
    handleUrlHash();
  }, [processHeadings, handleUrlHash]);

  return { scrollToHeading }
};

export default useHeading;