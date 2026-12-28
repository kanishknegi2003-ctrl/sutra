// Made by make.mjs from components/switch-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/switch.js';
import '../../components/switch-docs.js';

const page = stories('switch');
export default {
  title: 'Choosing/Switch',
  ...page.meta,
  parameters: { docs: { description: { component: 'Turns a setting on or off right away. If people have to press Save first, use a checkbox.' } }, actions: { handles: ["flips:change"] } },
};
export const Playground = page.playground;
export const Off = { name: 'Off', ...page.example('all', 0) };
export const On = { name: 'On', ...page.example('all', 1) };
export const Hover = { name: 'Hover', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const Loading = { name: 'Loading', ...page.example('all', 4) };
export const Error = { name: 'Error', ...page.example('all', 5) };
export const Disabled = { name: 'Disabled', ...page.example('all', 6) };
export const DisabledAndOn = { name: 'Disabled and on', ...page.example('all', 7) };
export const WithASecondLine = { name: 'With a second line', ...page.example('all', 8) };
export const Rows = { name: 'Rows', ...page.example('ways', 0) };
export const Cards = { name: 'Cards', ...page.example('ways', 1) };
export const SwitchFirst = { name: 'Switch first', ...page.example('ways', 2) };
export const CardsOneLoading = { name: 'Cards, one loading', ...page.example('ways', 3) };
export const CardsOneNotSaved = { name: 'Cards, one not saved', ...page.example('ways', 4) };
export const CardsDisabled = { name: 'Cards, disabled', ...page.example('ways', 5) };
