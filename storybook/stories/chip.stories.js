// Made by make.mjs from components/chip-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/chip.js';
import '../../components/chip-docs.js';

const page = stories('chip');
export default {
  title: 'Actions/Chip',
  ...page.meta,
  parameters: { docs: { description: { component: 'A small thing to press: a filter to choose, an extra to remove or a shortcut to use.' } }, actions: { handles: ["chip:remove"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Chosen = { name: 'Chosen', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const Disabled = { name: 'Disabled', ...page.example('all', 4) };
export const DisabledAndChosen = { name: 'Disabled and chosen', ...page.example('all', 5) };
export const FiltersWithCounts = { name: 'Filters with counts', ...page.example('ways', 0) };
export const PressToRemove = { name: 'Press to remove', ...page.example('ways', 1) };
export const ShortcutsWithIcons = { name: 'Shortcuts with icons', ...page.example('ways', 2) };
export const Small = { name: 'Small', ...page.example('ways', 3) };
