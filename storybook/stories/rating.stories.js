// Made by make.mjs from components/rating-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/rating.js';
import '../../components/rating-docs.js';

const page = stories('rating');
export default {
  title: 'Content/Rating',
  ...page.meta,
  parameters: { docs: { description: { component: 'Give stars, or show how many something has.' } }, actions: { handles: ["rating:change"] } },
};
export const Playground = page.playground;
export const NothingYet = { name: 'Nothing yet', ...page.example('all', 0) };
export const Given = { name: 'Given', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Error = { name: 'Error', ...page.example('all', 3) };
export const Disabled = { name: 'Disabled', ...page.example('all', 4) };
export const Small = { name: 'Small', ...page.example('all', 5) };
export const Stars = { name: 'Stars', ...page.example('ways', 0) };
export const ShortInAList = { name: 'Short, in a list', ...page.example('ways', 1) };
export const Tag = { name: 'Tag', ...page.example('ways', 2) };
export const Overview = { name: 'Overview', ...page.example('ways', 3) };
