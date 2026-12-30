// Made by make.mjs from components/button.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/button.js';

const page = stories('button');
export default {
  title: 'Actions/Button',
  ...page.meta,
  parameters: { docs: { description: { component: 'Starts an action. Use one primary button per screen, and a quieter type for everything else.' } } },
};
export const Playground = page.playground;
export const Primary = { name: 'Primary', ...page.example('all', 0) };
export const Secondary = { name: 'Secondary', ...page.example('all', 1) };
export const Outline = { name: 'Outline', ...page.example('all', 2) };
export const Ghost = { name: 'Ghost', ...page.example('all', 3) };
export const Error = { name: 'Error', ...page.example('all', 4) };
export const Success = { name: 'Success', ...page.example('all', 5) };
export const Disabled = { name: 'Disabled', ...page.example('all', 6) };
export const Small = { name: 'Small', ...page.example('ways', 0) };
export const Medium = { name: 'Medium', ...page.example('ways', 1) };
export const Large = { name: 'Large', ...page.example('ways', 2) };
export const Hover = { name: 'Hover', ...page.example('ways', 3) };
export const Pressed = { name: 'Pressed', ...page.example('ways', 4) };
export const Focused = { name: 'Focused', ...page.example('ways', 5) };
export const LeftIcon = { name: 'Left icon', ...page.example('ways', 6) };
export const RightIcon = { name: 'Right icon', ...page.example('ways', 7) };
export const SlideArrow = { name: 'Slide arrow', ...page.example('ways', 8) };
export const BouncyPress = { name: 'Bouncy press', ...page.example('ways', 9) };
