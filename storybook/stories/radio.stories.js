// Made by make.mjs from components/radio-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/radio.js';
import '../../components/radio-docs.js';

const page = stories('radio');
export default {
  title: 'Choosing/Radio',
  ...page.meta,
  parameters: { docs: { description: { component: 'Picks one from a short list, with every choice in view. For more than about six, use Select.' } }, actions: { handles: ["radios:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Chosen = { name: 'Chosen', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const Error = { name: 'Error', ...page.example('all', 4) };
export const Disabled = { name: 'Disabled', ...page.example('all', 5) };
export const DisabledAndChosen = { name: 'Disabled and chosen', ...page.example('all', 6) };
export const WithSecondLines = { name: 'With second lines', ...page.example('all', 7) };
export const OneSwitchedOff = { name: 'One switched off', ...page.example('all', 8) };
export const WithAPrice = { name: 'With a price', ...page.example('ways', 0) };
export const OnlyNames = { name: 'Only names', ...page.example('ways', 1) };
export const NothingChosenYet = { name: 'Nothing chosen yet', ...page.example('ways', 2) };
export const AsCardsHover = { name: 'As cards, hover', ...page.example('ways', 3) };
export const AsCardsFocused = { name: 'As cards, focused', ...page.example('ways', 4) };
export const AsCardsDisabled = { name: 'As cards, disabled', ...page.example('ways', 5) };
