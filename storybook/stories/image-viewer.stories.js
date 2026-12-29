// Made by make.mjs from components/image-viewer-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/image-viewer.js';
import '../../components/image-viewer-docs.js';

const page = stories('image-viewer');
export default {
  title: 'Pictures/Image viewer',
  ...page.meta,
  parameters: { docs: { description: { component: 'A picture over the whole screen, with zoom.' } }, actions: { handles: ["view:change","over:open","over:close"] } },
};
export const Playground = page.playground;
export const Open = { name: 'Open', ...page.example('all', 0) };
export const ZoomedIn = { name: 'Zoomed in', ...page.example('all', 1) };
export const TheLastOne = { name: 'The last one', ...page.example('all', 2) };
export const PhotosOfSomethingToBuy = { name: 'Photos of something to buy', ...page.example('ways', 0) };
export const OnlyThePicture = { name: 'Only the picture', ...page.example('ways', 1) };
