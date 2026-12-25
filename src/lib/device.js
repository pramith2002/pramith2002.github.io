// Phones and tablets get the same page without the heavy effects: no intro animation, no scroll
// smoothing and no blurs. The same condition is used in the "Phones and tablets" part of index.css.
export const LITE = window.matchMedia('(hover: none), (max-width: 767px)').matches;
