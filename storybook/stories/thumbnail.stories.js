// Made by make.mjs from components/thumbnail-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/thumbnail.js';
import '../../components/thumbnail-docs.js';

const page = stories('thumbnail');
export default {
  title: 'Pictures/Thumbnail',
  ...page.meta,
  parameters: { docs: { description: { component: 'A small picture you can choose, play or remove.' } } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Chosen = { name: 'Chosen', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const Loading = { name: 'Loading', ...page.example('all', 4) };
export const DidnTLoad = { name: 'Didn’t load', ...page.example('all', 5) };
export const Disabled = { name: 'Disabled', ...page.example('all', 6) };
export const PickYourCravings = { name: 'Pick your cravings', ...page.example('ways', 0) };
export const PhotosForAReview = { name: 'Photos for a review', ...page.example('ways', 1) };
export const Video = { name: 'Video', ...page.example('ways', 2) };
export const FourShapes = { name: 'Four shapes', ...page.example('ways', 3) };
export const ThreeSizes = { name: 'Three sizes', ...page.example('ways', 4) };
