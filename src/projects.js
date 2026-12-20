import releases from './releaseManifest.json' with { type: 'json' };
import { owuiGalleryVideos } from './owuiVideos.js';
const asset = (name) => `${import.meta.env?.BASE_URL ?? './'}assets/${name}`;

// Set hidden: true to take a project off the site without deleting its entry or files.
export const catalog = [
  {
    id: 'owui',
    name: 'OWUI Ultimate',
    status: 'available',
    tier: 'paid',
    badge: 'Fab · Paid',
    description: 'Complete game UI kit for PC and console: menus, HUD, settings, saves, map, inventory, quests, skill tree, shop and five themes. Blueprint only.',
    image: asset('owui.jpg'),
    imageAlt: 'OWUI Ultimate: menus and settings, HUD and map, inventory and quests, five themes, with the Neon Coast, Redline, Dread and Gilded screens fanned out.',
    platforms: ['Unreal Engine 5.0 – 5.9'],
    plannedPlatforms: [],
    downloadUrl: null,
    storeUrl: 'https://www.fab.com/listings/989c8b9f-183d-4225-b251-f9f9719c993e',
    storeLabel: 'Get it on Fab',
    gallery: [
      ...owuiGalleryVideos,
      { src: asset('owui/01_neon_coast_menu.jpg'), title: 'Neon Coast theme', text: 'Open-world crime look: sunset neon, slanted buttons and a continue card. One of five showcase themes.', alt: 'OWUI screenshot: Neon Coast main menu.' },
      { src: asset('owui/02_redline_hub.jpg'), title: 'Redline theme', text: 'Competitive shooter look: a play hub with modes, player card and party slots.', alt: 'OWUI screenshot: Redline play hub.' },
      { src: asset('owui/03_dread_menu.jpg'), title: 'Dread theme', text: 'Survival horror look: typewriter text, film grain and a failing light.', alt: 'OWUI screenshot: Dread main menu.' },
      { src: asset('owui/04_quest_journal.jpg'), title: 'Quest Journal', text: 'Active, completed and failed quests with steps, rewards and tracking to the HUD.', alt: 'OWUI screenshot: quest journal.' },
      { src: asset('owui/05_skill_tree.jpg'), title: 'Skill Tree', text: 'Skill trees from data: ranks, costs, parent skills, points and a reset.', alt: 'OWUI screenshot: skill tree.' },
    ],
    packs: [
      { name: 'OWUI Settings Menu', price: 'Free', image: asset('owui/packs/settings-menu.jpg'), storeUrl: 'https://www.fab.com/listings/14a6ca40-b0be-4940-bb24-7234c57c68bc', storeLabel: 'Get it free on Fab', text: 'The full settings screen, free: graphics, upscalers, audio, accessibility, key and gamepad rebinding, plus a pause menu.' },
      { name: 'OWUI Base Kit', price: 'Paid', image: asset('owui/packs/base-kit.jpg'), storeUrl: 'https://www.fab.com/listings/e9db4d29-d143-434d-92cc-570b56d2544c', storeLabel: 'Get it on Fab', text: 'Front end, settings, saves, pause, loading screens, photo mode, HUD with a layout editor, and UI Studio.' },
      { name: 'OWUI Map & Navigation', price: 'Paid', image: asset('owui/packs/map-navigation.jpg'), storeUrl: 'https://www.fab.com/listings/9a0853c1-ac76-4eea-96f2-e2b09b4bf083', storeLabel: 'Get it on Fab', text: 'World map, minimap, compass and a scanner pulse, with markers, waypoints and pings shared across all of them.' },
      { name: 'OWUI Weapon Customization', price: 'Paid', image: asset('owui/packs/weapon-customization.jpg'), storeUrl: 'https://www.fab.com/listings/72681aba-eb5a-4582-8e55-ee45e93e999a', storeLabel: 'Get it on Fab', text: 'A loadout screen with attachment slots, stat comparison and a 3D weapon preview, driven by data assets.' },
    ],
    documentationUrl: '#/docs/owui',
    introduction: 'The whole UI of your game, ready to drop in. Add one component to your Player Controller, pick a config and press Play: front end, pause, settings, saves, loading screen and HUD are there. Add the packs you need and switch the whole look with one call.',
    features: [
      ['Menus and settings', 'Splash, main menu, chapters, credits, pause, about 70 ready settings and key remapping with conflict rules. Keyboard, mouse and gamepad, with Xbox, PlayStation and Switch key icons.'],
      ['HUD from one call', 'Your game sends values with Report Stat and Push Notice. Stat bars, notices, subtitles, objectives, ammo, XP and a skill bar update on their own.'],
      ['Eight gameplay packs', 'Map & Navigation, Inventory & Inspect, Quest Journal, Skill Tree, Weapon Customization, Shop & Crafting, Combat HUD and Weapon Wheel.'],
      ['Five showcase themes', 'Neon Coast, Vector, Dread, Gilded and Redline, each with its own HUD, main menu, pause screen and demo map, plus 15 animated button styles.'],
      ['Make it yours (new in 1.1)', 'Press F12 and restyle the whole UI while the game runs. 20 animation presets, a HUD layout editor for players, DLSS, FSR and XeSS settings, and a Setup Wizard for your own project.'],
    ],
    support: 'Blueprint only, no code modules or plugins. Made for PC, console and big screens with keyboard, mouse and gamepad. Tested on every Unreal Engine version from 5.0 to 5.9 on Windows (UE 5.0 in an Enhanced Input and a Classic Input version). Every Blueprint is explained with colour-coded comments. Paid product, sold and licensed only through Fab. Try the free playable demo (Windows) first: github.com/goutam2305/goutam2305.github.io/releases/tag/owui-demo-1.0. Help and guides on Discord: discord.gg/YbMuvUwPXw.',
  },
  {
    id: 'easyviewer',
    name: 'EasyViewer',
    status: 'available',
    tier: 'paid',
    badge: 'Fab · Paid',
    description: 'Orbit viewer, clickable hotspots and in-game item inspection for Unreal Engine. Blueprint only.',
    image: asset('easyviewer.jpg'),
    imageAlt: 'A low-poly character on a lit pedestal with hotspot rings on the head and chest.',
    platforms: ['Unreal Engine 5.0 – 5.9'],
    plannedPlatforms: [],
    downloadUrl: null,
    storeUrl: 'https://www.fab.com/listings/705bcc08-2dba-4477-af1f-22d955d5f8c9',
    storeLabel: 'Get it on Fab',
    gallery: [
      { youtubeId: 'DFiwO78sUlQ', src: asset('easyviewer/trailer_poster.jpg'), title: 'Trailer', text: 'Orbit, hotspots, turntable and item inspection in under a minute.', alt: 'EasyViewer trailer.' },
      { src: asset('easyviewer/03_hotspot_chest.jpg'), title: 'Focus on a detail', text: 'Click a hotspot and the camera flies to it, then orbit, pan and zoom stay around that spot.', alt: 'EasyViewer screenshot: focus on a detail.' },
      { src: asset('easyviewer/05_turntable.jpg'), title: 'Turntable mode', text: 'Drag on the object to spin it, drag anywhere else to orbit the camera. Works with touch.', alt: 'EasyViewer screenshot: turntable mode.' },
      { src: asset('easyviewer/07_inspect_item.jpg'), title: 'Item inspection', text: 'Pick up an item from gameplay, turn it in your hands and put it back exactly where it was.', alt: 'EasyViewer screenshot: item inspection.' },
    ],
    documentationUrl: '#/docs/easyviewer',
    introduction: 'Turn any object into an interactive showcase. Drop one Blueprint into your level, pick the object and press Play: the camera frames it and your players orbit, pan and zoom with mouse, touch or gamepad.',
    features: [
      ['Orbit viewer', 'Orbit, pan and zoom with smoothing, inertia and automatic framing. The camera never goes below the ground.'],
      ['Hotspots', 'Rings grow and show their name on hover. Click one and the camera flies to that detail and stays around it.'],
      ['Item inspection', 'Call Inspect Item from gameplay: the item flies into the player’s hands, turns freely and goes back exactly where it was.'],
      ['Turntable mode', 'Drag on the object to spin it, drag anywhere else to orbit the camera. Works with touch on mobile.'],
    ],
    support: 'Blueprint only, no code modules. Tested on every Unreal Engine version from 5.0 to 5.9 on Windows, and on Android. Builds for Windows, macOS, Linux, Android and iOS. Version 3.1 (free update for owners): easier hotspot clicks, long drags past the screen edge, Inspect while paused, Inspect without possession, and every Blueprint explained with colour-coded comments. Paid product, sold and licensed only through Fab. Try the free playable demo (Windows) first: drive.google.com/file/d/1Wsv7kj3lVGhObQwpn7rPgLKYMHIKrWhh/view. Help and guides on Discord: discord.gg/YbMuvUwPXw.',
  },
  {
    id: 'ez-topology',
    name: 'E-Z Topology',
    status: 'beta',
    tier: 'free',
    badge: 'Free beta',
    description: 'Draw surface curves, connect quad panels and tune their edge counts in 3ds Max.',
    image: asset('ez-topology.webp'),
    imageAlt: 'A cream lounge chair transitioning into a clean green quad mesh.',
    platforms: ['3ds Max'],
    plannedPlatforms: ['Maya'],
    downloadUrl: null,
    documentationUrl: '#/docs/ez-topology',
    introduction: 'Draw two curves on a cushion and bridge them into a quad panel. Pick an outside edge and draw a single stroke to grow its neighbor. Adjust the density while you can still shape the curves, then accept the connected mesh.',
    features: [
      ['Draw & extend', 'Place quads, move vertices and extend the borders you choose.'],
      ['Curve network', 'Shape a fitted curve with anchors and tangent handles. Extend a green panel in either stroke direction and preview the shared seam.'],
      ['Local edge counts', 'Set the outside rail to 1–128 edges per open span. Keep the earlier seam fixed and watch the neighboring quads redistribute.'],
      ['Select & refine', 'Select edges, adjust loops and relax your cage while it stays on the source surface.'],
    ],
    support: 'Preview for 3ds Max 2026 on Windows. Curve network works with the included tools. Maya support is planned.',
  },
  {
    id: 'pixcanto',
    name: 'PixCanto',
    status: 'beta',
    tier: 'free',
    badge: 'Free web app',
    description: 'Draw pixel art, animate sprites on a layered timeline and export PNG sprite sheets. No login required.',
    image: '/pixcanto/preview.png',
    imageAlt: 'Pip and the lantern on the PixCanto drawing canvas with six walking poses.',
    platforms: ['Web browser'],
    plannedPlatforms: [],
    webUrl: '/pixcanto/',
    documentationUrl: '/pixcanto/draw/guide.html',
  },
  {
    id: 'ez-stitchnseam',
    name: 'E-Z StitchNSeam',
    hidden: true,
    status: 'beta',
    tier: 'free',
    badge: 'Free beta',
    description: 'Editable 3D stitches along your splines. One stitch set, one selectable object.',
    image: asset('ez-stitchnseam.svg'),
    imageAlt: 'Illustration of curved stitch patterns along an upholstered surface.',
    platforms: ['3ds Max'],
    plannedPlatforms: [],
    downloadUrl: null,
    documentationUrl: '#/docs/ez-stitchnseam',
    introduction: 'Draw the path. Shape the thread. Create live 3D stitches along one or several splines, then refine the pattern and dimensions from a single object.',
    features: [
      ['Eight stitch patterns', 'Straight, Cross, Double, Zigzag, Herringbone, Blanket, Arched and Bridge, with Round or Flat thread.'],
      ['Live control', 'Edit source splines, adjust dimensions and placement, or apply settings to selected source rows.'],
      ['One object per set', 'Keep dense stitch sets manageable with Fast output, then convert deliberately to Editable Poly.'],
    ],
    support: 'Prepared and tested for 3ds Max 2026 on Windows. Automatic thread materials need supported V-Ray classes; geometry does not. Seam and hole generation are coming soon.',
  },
  {
    id: 'ez-reference',
    name: 'E-Z Reference',
    hidden: true,
    status: 'beta',
    tier: 'free',
    badge: 'Free beta',
    description: 'Drop an image, set its real size and create a reference plane in your scene.',
    image: asset('ez-reference.svg'),
    imageAlt: 'Illustration of calibrated front and side reference-image planes.',
    platforms: ['3ds Max'],
    plannedPlatforms: [],
    downloadUrl: null,
    documentationUrl: '#/docs/ez-reference',
    introduction: 'Keep your reference where you model. Drop an image, choose a view and enter a known measurement. E-Z Reference creates a calibrated image plane with its proportions intact.',
    features: [
      ['Drop & preview', 'Load PNG, JPEG, TIFF or BMP images in a modeless Max window.'],
      ['Six views, true proportions', 'Choose Front, Back, Left, Right, Top or Bottom and calibrate by width or height.'],
      ['Keep references organised', 'Select, lock and restore planes, with image copies stored beside an ordinary saved scene.'],
    ],
    support: 'Prepared for 3ds Max 2026 on Windows. Save a local .max scene first. Linked/network image workflows are not included in this beta.',
  },
].map(project => {
  const release = releases[project.id];
  return { ...project, release, downloadUrl: release ? `${import.meta.env?.BASE_URL ?? './'}downloads/${release.fileName}` : null };
});

export const projects = catalog.filter((project) => !project.hidden);

export const tiers = [
  { id: 'paid', eyebrow: 'Paid · on Fab', title: 'Projects', note: 'Complete, supported projects. Bought and downloaded through Fab.' },
  { id: 'free', eyebrow: 'Free · tools and apps', title: 'Free tools', note: 'Open a web app or download a tool for free.' },
];

export const filters = [
  { id: 'all', label: 'All tools' },
  { id: 'available', label: 'Available' },
  { id: 'development', label: 'In development' },
];

export function getDownloadUrl(project) {
  if (!project.downloadUrl) return null;
  if (/^(?:\.\/|\/)downloads\/[A-Za-z0-9][A-Za-z0-9._-]*\.mzp$/.test(project.downloadUrl)) return project.downloadUrl;
  try {
    const url = new URL(project.downloadUrl);
    return url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

export function getStoreUrl(project) {
  try {
    const url = new URL(project.storeUrl ?? '');
    return url.protocol === 'https:' && url.hostname === 'www.fab.com' ? url.href : null;
  } catch {
    return null;
  }
}

export function filterProjects(items, filter) {
  if (filter === 'available') return items.filter((project) => project.status !== 'coming-soon' && (project.webUrl || getDownloadUrl(project) || getStoreUrl(project)));
  if (filter === 'development') return items.filter((project) => project.status === 'development');
  return items;
}

export function parseRoute(hash = '') {
  if (hash === '' || hash === '#' || hash === '#/' || hash === '#/tools') return { page: 'tools' };
  if (hash === '#/about') return { page: 'about' };
  if (hash === '#/contact/pixcanto') return { page: 'contact', topic: 'PixCanto beta feedback' };
  if (hash === '#/contact') return { page: 'contact' };
  if (hash === '#/terms') return { page: 'terms' };
  const documentation = /^#\/docs\/ez-topology(?:\?section=([a-z-]+))?$/.exec(hash);
  if (documentation) return { page: 'documentation', section: documentation[1] ?? null };
  const productDocumentation = /^#\/docs\/([a-z0-9-]+)(?:\?section=([a-z-]+))?$/.exec(hash);
  const documented = productDocumentation && projects.find((item) => item.id === productDocumentation[1]);
  if (documented?.webUrl) return { page: 'web', url: documented.documentationUrl };
  if (documented) return { page: 'product-documentation', project: documented, section: productDocumentation[2] ?? null };
  const match = /^#\/tools\/([a-z0-9-]+)$/.exec(hash);
  const project = match && projects.find((item) => item.id === match[1]);
  if (project?.webUrl) return { page: 'web', url: project.webUrl };
  return project ? { page: 'project', project } : { page: 'not-found' };
}

export function getInitialTheme(storage, systemDark = false) {
  try {
    const saved = storage?.getItem('goutam-lab-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* Storage is optional, including in restricted browsers. */ }
  return systemDark ? 'dark' : 'light';
}
