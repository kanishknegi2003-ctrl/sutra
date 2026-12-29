// Made by make.mjs from components/carousel-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/carousel.js';
import '../../components/carousel-docs.js';

const page = stories('carousel');
export default {
  title: 'Pictures/Carousel',
  ...page.meta,
  parameters: { docs: { description: { component: 'Things side by side that you swipe through.' } }, actions: { handles: ["carousel:change"] } },
};
export const Playground = page.playground;
export const OneAtATime = { name: 'One at a time', ...page.example('all', 0) };
export const APeekAtTheNext = { name: 'A peek at the next', ...page.example('all', 1) };
export const AsManyAsFit = { name: 'As many as fit', ...page.example('all', 2) };
export const MovesByItself = { name: 'Moves by itself', ...page.example('all', 3) };
export const Playlists = { name: 'Playlists', ...page.example('ways', 0) };
export const OnlyPictures = { name: 'Only pictures', ...page.example('ways', 1) };
export const ThingsToBuy = { name: 'Things to buy', ...page.example('ways', 2) };
