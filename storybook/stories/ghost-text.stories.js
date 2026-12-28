// Made by make.mjs from components/ghost-text-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/ghost-text.js';
import '../../components/ghost-text-docs.js';

const page = stories('ghost-text');
export default {
  title: 'AI input/Ghost text',
  ...page.meta,
  parameters: { docs: { description: { component: 'It finishes your sentences, like an old couple.' } }, actions: { handles: ["ghost:ask","ghost:take"] } },
};
export const Playground = page.playground;
export const Empty = { name: 'Empty', ...page.example('all', 0) };
export const WithASuggestion = { name: 'With a suggestion', ...page.example('all', 1) };
export const Disabled = { name: 'Disabled', ...page.example('all', 2) };
export const ForAnAddress = { name: 'For an address', ...page.example('ways', 0) };
export const ForAReview = { name: 'For a review', ...page.example('ways', 1) };
