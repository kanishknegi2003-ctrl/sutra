// Made by make.mjs from components/skeleton-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/skeleton-docs.js';

const page = stories('skeleton');
export default {
  title: 'Messages/Skeleton',
  ...page.meta,
  parameters: { docs: { description: { component: 'Holds the place of something still loading, so the page doesn’t jump.' } } },
};
export const Playground = page.playground;
export const Card = { name: 'Card', ...page.example('all', 0) };
export const List = { name: 'List', ...page.example('all', 1) };
export const Profile = { name: 'Profile', ...page.example('all', 2) };
export const Text = { name: 'Text', ...page.example('all', 3) };
export const Shine = { name: 'Shine', ...page.example('ways', 0) };
export const Pulse = { name: 'Pulse', ...page.example('ways', 1) };
export const Still = { name: 'Still', ...page.example('ways', 2) };
export const Loaded = { name: 'Loaded', ...page.example('ways', 3) };
