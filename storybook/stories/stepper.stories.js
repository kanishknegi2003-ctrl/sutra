// Made by make.mjs from components/stepper-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/stepper.js';
import '../../components/stepper-docs.js';

const page = stories('stepper');
export default {
  title: 'Actions/Quantity stepper',
  ...page.meta,
  parameters: { docs: { description: { component: 'Starts as an Add button. Press it to choose how many.' } }, actions: { handles: ["stepper:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Disabled = { name: 'Disabled', ...page.example('all', 3) };
export const Small = { name: 'Small', ...page.example('all', 4) };
export const Added = { name: 'Added', ...page.example('ways', 0) };
export const AfterAddingHover = { name: 'After adding, hover', ...page.example('ways', 1) };
export const AfterAddingFocused = { name: 'After adding, focused', ...page.example('ways', 2) };
export const AsManyAsAllowed = { name: 'As many as allowed', ...page.example('ways', 3) };
export const AfterAddingDisabled = { name: 'After adding, disabled', ...page.example('ways', 4) };
export const AfterAddingSmall = { name: 'After adding, small', ...page.example('ways', 5) };
export const WithoutTheAddButton = { name: 'Without the Add button', ...page.example('ways', 6) };
export const InAMenu = { name: 'In a menu', ...page.example('ways', 7) };
