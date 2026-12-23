/**
 * Shows the header logo once the page's own heading has scrolled away.
 *
 * The logo starts hidden, with its space kept. It appears when the heading is
 * `distance` pixels past the foot of the sticky header, and goes again when the
 * heading returns. Without JavaScript it stays hidden.
 */
interface Options {
  heading: string;
  logo: string;
  header: string;
  /** Extra scrolling, in pixels, after the heading has gone. */
  distance: number;
}

export function revealAfterHeading({ heading, logo, header, distance }: Options) {
  const title = document.querySelector(heading);
  const mark = document.querySelector(logo);
  const bar = document.querySelector(header);
  if (!title || !mark || !bar) return;

  const show = (shown: boolean) => {
    mark.classList.toggle('is-shown', shown);
    if (shown) {
      mark.removeAttribute('aria-hidden');
      mark.removeAttribute('tabindex');
    } else {
      mark.setAttribute('aria-hidden', 'true');
      mark.setAttribute('tabindex', '-1');
    }
  };

  let observer: IntersectionObserver | undefined;
  // The header's height changes with text size, so the line it draws moves too.
  new ResizeObserver(() => {
    const line = Math.round(bar.getBoundingClientRect().height) - distance;
    observer?.disconnect();
    observer = new IntersectionObserver(
      ([entry]) => show(!entry.isIntersecting && entry.boundingClientRect.bottom <= line),
      { rootMargin: `${-line}px 0px 0px 0px` },
    );
    observer.observe(title);
  }).observe(bar);
}
