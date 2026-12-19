const asset = (name) => `${import.meta.env?.BASE_URL ?? './'}assets/${name}`;

// The OWUI videos, used by the product page and the documentation.
// Put a video's YouTube ID in youtubeId once it is public; until then the product page keeps the 1.0 video
// and the documentation spot stays hidden, so the site can be published at any time.
export const owuiVideos = {
  trailer: {
    youtubeId: 'SW_jMsYpQPs', src: asset('owui/trailer_11_poster.jpg'), title: 'Trailer',
    text: 'New in 1.1: UI Studio, animation presets, the HUD layout editor and the Setup Wizard, with all five themes.', alt: 'OWUI Ultimate 1.1 trailer.',
  },
  overview: {
    youtubeId: '_62RRY7fPvc', src: asset('owui/overview_11_poster.jpg'), title: 'Feature overview',
    text: 'Everything inside version 1.1, and how it drops into your own project, in five and a half minutes.', alt: 'OWUI Ultimate 1.1 feature overview video.',
  },
  core: {
    youtubeId: 'IfE_HScR73Q', src: asset('owui/base_kit_poster.jpg'), title: 'Base Kit overview',
    text: 'The core that every pack and theme builds on: front end, settings, saves, HUD and UI Studio.', alt: 'OWUI Base Kit overview video.',
  },
};

const previous = {
  trailer: { youtubeId: 'B--luybDcKQ', src: asset('owui/trailer_poster.jpg'), title: 'Trailer', text: 'Menus, HUD, packs and all five themes in 90 seconds.', alt: 'OWUI Ultimate trailer.' },
  overview: { youtubeId: 'lqUCH0ylIko', src: asset('owui/overview_poster.jpg'), title: 'Feature overview', text: 'Everything inside, and how it drops into your own project, in four minutes.', alt: 'OWUI Ultimate feature overview video.' },
};

export const owuiGalleryVideos = Object.keys(owuiVideos)
  .map((key) => (owuiVideos[key].youtubeId ? owuiVideos[key] : previous[key]))
  .filter(Boolean);
