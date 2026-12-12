/** Link to a page below the base path that GitHub Pages serves the site from. */
export const url = (page = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${page}`;
