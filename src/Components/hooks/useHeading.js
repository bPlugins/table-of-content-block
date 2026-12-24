import { useCallback, useEffect } from 'react';

const useHeading = (tagName, headings) => {
  // The anchor inside the heading says which one it is: several headings can have the same text
  const scrollToHeading = useCallback((id) => {
    document.getElementById(id)?.parentElement?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }, []);

  const processHeadings = useCallback(() => {
    // Every "Anchors By Tags" entry was removed: nothing to look for
    if (!tagName.length) return;

    const rest = [...headings];
    document.body.querySelectorAll(tagName.join(", ")).forEach((element) => {
      const index = rest.findIndex((heading) => heading.tag === element.tagName && heading.contents?.trim() === element.textContent?.trim());
      if (index < 0) return;

      // Each saved heading belongs to one heading on the page, in the same order
      const [currentHeading] = rest.splice(index, 1);
      const hasExistingId = Array.from(element.children).some(child => child.getAttribute("id")?.startsWith("bppb-heading-anchor-"));
      if (hasExistingId) return;

      const span = document.createElement("span");
      span.setAttribute("id", currentHeading.id);
      element.insertAdjacentElement("afterbegin", span);
    });

  }, [tagName, headings]);

  const handleUrlHash = useCallback(() => {
    const url = window.location.hash;
    // Only this block's own links: any other hash belongs to the page
    if (!/^#bppb-heading-anchor-\d+$/.test(url)) return;

    setTimeout(() => {
      document.querySelector(`.wp-block-table-of-content-block-table-of-content [href='${url}']`)?.click();
    }, 1000);
  }, []);

  useEffect(() => {
    processHeadings();
    handleUrlHash();
  }, [processHeadings, handleUrlHash]);

  return { scrollToHeading }
};

export default useHeading;