// Made by make.mjs from components/avatar-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/avatar.js';
import '../../components/avatar-docs.js';

const page = stories('avatar');
export default {
  title: 'Pictures/Avatar',
  ...page.meta,
  parameters: { docs: { description: { component: 'A person, as a picture, their initials or an icon.' } } },
};
export const Playground = page.playground;
export const Pictures = { name: 'Pictures', ...page.example('all', 0) };
export const Initials = { name: 'Initials', ...page.example('all', 1) };
export const Icon = { name: 'Icon', ...page.example('all', 2) };
export const Square = { name: 'Square', ...page.example('all', 3) };
export const AroundBusyAndAway = { name: 'Around, busy and away', ...page.example('ways', 0) };
export const EatingTogether = { name: 'Eating together', ...page.example('ways', 1) };
export const SmallGroup = { name: 'Small group', ...page.example('ways', 2) };
export const PictureDidnTLoad = { name: 'Picture didn’t load', ...page.example('ways', 3) };
