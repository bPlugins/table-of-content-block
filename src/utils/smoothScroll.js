const links = '.wp-block-table-of-content-block-table-of-content a[href^="#"]';
// The default theme shows a hand on the whole row, and the slide theme marks the row that was clicked
const rows = '.wp-block-table-of-content-block-table-of-content :is(.bblocks-tbcn-list-item-content, .slide-list)';
const visitorEvents = ['wheel', 'touchmove', 'keydown', 'pointerdown', 'popstate'];

// Ends the scroll that is running
let stop = () => { };

// A click on a link of the table scrolls smoothly, and stops exactly at the heading. The browser alone jumps where a theme or another plugin
// has switched smooth scrolling off, takes only a moment in Safari, and stops at the wrong place when images or ads load on the way, or when
// the mouse wheel still runs out.
// It still opens the link: the address, the back button, the keyboard focus, and a closed "Details" block around the heading.
const smoothScroll = (event) => {
  // Another script takes care of this click, or the link opens in a new tab
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const link = event.target.closest?.(links);
  // A click beside the text (on the number, for example) opens the link of this row, unless it has selected some text
  if (!link && window.getSelection().isCollapsed) event.target.closest?.(rows)?.querySelector(links)?.click();

  const anchor = link && document.getElementById(link.hash.slice(1));
  if (!anchor) return;

  stop();

  const heading = anchor.closest('h1, h2, h3, h4, h5, h6') || anchor;
  // Everything around the heading that can scroll: the page, or an element of the theme
  const boxes = [];
  for (let box = heading.parentElement; box; box = box.parentElement) boxes.push(box);
  const getTops = () => boxes.map(({ scrollTop }) => scrollTop);
  const setTops = (tops) => boxes.forEach((box, i) => box.scrollTop !== tops[i] && box.scrollTo({ top: tops[i], behavior: 'instant' }));

  // How far a fixed header lies over the first line of the heading
  const getCover = () => {
    // Only the text: custom CSS can move the anchor, or give it a height
    const text = document.createRange();
    text.selectNodeContents(heading);
    text.setStartAfter(anchor);
    const box = heading.getBoundingClientRect();
    const { left, top, width, height } = Array.from(text.getClientRects()).find((line) => line.width) || box;

    return Math.max(...[top + height / 4, top + height * 3 / 4].map((y) => {
      let bottom = 0;
      for (let element = document.elementFromPoint(left + width / 2, y); element && !element.contains(heading); element = element.parentElement) {
        bottom = Math.max(bottom, element.getBoundingClientRect().bottom);
        // Something bigger than half of the screen is not a header
        if (/fixed|sticky/.test(getComputedStyle(element).position)) return bottom < window.innerHeight / 2 ? bottom - Math.min(top, box.top) : 0;
      }

      return 0;
    }));
  };

  // Where the boxes must stand to show the heading. The browser knows it best (scroll margins, the end of the page), so the boxes go there
  // and back before the screen is drawn
  const findPlace = () => {
    const now = getTops();
    const [forAnchor, forHeading] = [anchor, heading].map((element) => {
      element.scrollIntoView({ behavior: 'instant', block: 'start' });
      return getTops();
    });
    setTops(forAnchor.map((top, i) => Math.min(top, forHeading[i])));

    // Below the header can be a second one
    for (let i = 0; i < 3; i++) {
      const cover = getCover();
      if (cover) [...boxes].reverse().find(({ scrollTop }) => scrollTop)?.scrollBy({ top: -cover, behavior: 'instant' });
    }

    const place = getTops();
    setTops(now);

    return place;
  };

  // For the first steps, the browser's own scroll must not jump to the heading
  const setSmooth = (isSmooth) => boxes.forEach((box) => {
    if (isSmooth && box.scrollHeight > box.clientHeight) return box.style.setProperty('scroll-behavior', 'smooth', 'important');

    box.style.removeProperty('scroll-behavior');
    if (!box.getAttribute('style')) box.removeAttribute('style');
  });

  let frame, passed, duration;
  let before = performance.now();
  // The time since the click, and of the last movement. It runs only while the page draws: a long script, or another tab in front, makes the
  // scroll longer, but does not end it
  let clock = 0;
  let active = 0;
  let steps = 0;
  // The part of the way that is still ahead, from 1 to 0
  let ahead = 0;
  let isThere = false;
  // The place of the heading after the last step, and when another script has scrolled the page
  let last, other;
  // The last wheel event and its time (at first: the click), and how far the wheel was turned in a new movement
  let wheel;
  let wheeled = 0;
  let turned = 0;

  const step = (now) => {
    frame = requestAnimationFrame(step);
    // The first step can be a bit older than the click
    const time = Math.min(Math.max(now - before, 0), 40);
    before = now;
    clock += time;
    if (++steps === 5) setSmooth(false);

    // It stays for a moment after the arrival: what loads late above the heading would push it away
    if (clock - active > 2000 || (clock > 8000 && !ahead)) return stop();
    // In a closed "Details" block or tab: the browser or another script opens it first
    if (!(heading.checkVisibility?.() ?? heading.getClientRects().length)) return;

    const { top } = heading.getBoundingClientRect();
    const at = getTops().reduce((sum, scrollTop) => sum + scrollTop, top);
    const isMoved = last && Math.abs(top - last.top) > 1;

    // The wheel still pushes the page. Where a script scrolls instead of the browser, it has stopped the wheel event
    const isPushed = clock - wheeled < 100 && !wheel?.defaultPrevented;
    // The heading has the same place on the page, so another script scrolls (or the visitor, with the scrollbar)
    if (isMoved && !isPushed && Math.abs(at - last.at) < 1 && steps > 6) {
      if (isThere) return stop();

      ahead = 0;
      last = { top, at };
      other = active = clock;
      return;
    }
    if (other !== undefined) {
      if (clock - other < 100) return;
      // It has shown the heading itself, maybe with some space above it
      if (top >= 0 && top < window.innerHeight / 2 && !getCover()) return stop();

      other = last = undefined;
    }

    if (!ahead) {
      if (last && !isMoved && !getCover()) {
        last.at = at;
        return;
      }

      const place = findPlace();
      const distance = Math.max(...getTops().map((scrollTop, i) => Math.abs(place[i] - scrollTop)));
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // The page ends here, so it can't bring the heading to the top. The heading blinks, or the link would seem to do nothing
      const near = window.innerHeight / 10;
      if (passed === undefined && !isThere && !isReduced && distance < near && top - distance > near) {
        heading.animate?.({ opacity: 0.2 }, { duration: 300, iterations: 4, direction: 'alternate' });
      }

      if (distance <= 1) {
        isThere = true;
        last = { top, at };
        return;
      }

      ahead = 1;
      passed = 0;
      duration = isReduced ? 0 : Math.min(1000, 400 + distance / 8);
    }

    // The heading can move on the way (images, ads, fonts), so every step starts from what is there now
    passed += time;
    const next = passed < duration ? (1 + Math.cos(Math.PI * passed / duration)) / 2 : 0;
    const place = findPlace();
    setTops(getTops().map((scrollTop, i) => place[i] + (scrollTop - place[i]) * next / ahead));
    ahead = next;
    isThere = isThere || !ahead;
    active = clock;
    last = { top: heading.getBoundingClientRect().top, at };
  };

  // The visitor does something else
  const onVisitor = (visitor) => {
    const { type, key, deltaY } = visitor;
    // The second half of a double click
    if ('pointerdown' === type && clock < 500) return;
    // A key that does nothing alone
    if (/^(Alt|Control|Meta|Shift)$/.test(key)) return;
    // The link itself, not the back button
    if ('popstate' === type && window.location.hash === link.hash) return;
    if ('wheel' === type) {
      // The rest of a movement from before the click does not count (for a second at most), nor a finger that only lies on the trackpad
      const isNew = turned || clock - wheeled > 100 || clock > 1200;
      wheel = visitor;
      wheeled = clock;
      turned += isNew ? Math.abs(deltaY) : 0;
      if (turned < (isThere ? 1 : 50)) return;
    }

    stop();
  };

  stop = () => {
    cancelAnimationFrame(frame);
    visitorEvents.forEach((name) => window.removeEventListener(name, onVisitor, { capture: true }));
    setSmooth(false);
    stop = () => { };
  };
  visitorEvents.forEach((name) => window.addEventListener(name, onVisitor, { capture: true, passive: true }));

  setSmooth(true);
  frame = requestAnimationFrame(step);
};

export default smoothScroll;
