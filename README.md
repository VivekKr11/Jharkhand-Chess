# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Galleries

The homepage Image Gallery uses the mixed photo list in `src/pages/Home/galleryImages.js`.
For the event-wise Gallery, add image files under `public/events` and list their public
paths in the appropriate event's `photos` array in `src/pages/eventGalleries.js`.
For a new event, add an entry with a unique ID, title, date, and photos. The two
galleries are maintained separately; there is no website upload form.
The event-wise Gallery is temporarily inactive in navigation and search. Its direct
route shows an empty message. When its content is finalized, set `GALLERY_CONTENT_READY`
to `true` in `src/pages/EventGalleryPage.jsx` and restore the navigation and search links.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
