// Made by make.mjs from components/swipe-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/swipe.js';
import '../../components/swipe-docs.js';

const page = stories('swipe');
export default {
  title: 'Actions/Swipe actions',
  ...page.meta,
  parameters: { docs: { description: { component: 'Swipe a row to archive, pin or delete it.' } }, actions: { handles: ["swipe:action"] } },
};
export const Playground = page.playground;
export const Closed = { name: 'Closed', ...page.example('all', 0) };
export const OpenToTheLeft = { name: 'Open to the left', ...page.example('all', 1) };
export const OpenToTheRight = { name: 'Open to the right', ...page.example('all', 2) };
export const SwipedAllTheWay = { name: 'Swiped all the way', ...page.example('all', 3) };
export const OneThingToDo = { name: 'One thing to do', ...page.example('ways', 0) };
export const LaterOrNever = { name: 'Later, or never', ...page.example('ways', 1) };
