/** Store page of the full game. */
export const ITCH_URL = 'https://quillraven.itch.io/blood-goo';

/** Link to a page below the base path that GitHub Pages serves the site from; pages end in a slash, files keep their name. */
export const url = (page = '') => {
  const path = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${page}`;
  return path.endsWith('/') || /\.\w+$/.test(page) ? path : `${path}/`;
};
