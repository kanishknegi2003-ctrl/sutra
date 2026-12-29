// Made by make.mjs from components/pull-refresh-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/pull-refresh.js';
import '../../components/pull-refresh-docs.js';

const page = stories('pull-refresh');
export default {
  title: 'Actions/Pull to refresh',
  ...page.meta,
  parameters: { docs: { description: { component: 'Pull a list down and it fetches what is new.' } }, actions: { handles: ["pull:refresh"] } },
};
export const Playground = page.playground;
export const Pulling = { name: 'Pulling', ...page.example('all', 0) };
export const EnoughLetGo = { name: 'Enough, let go', ...page.example('all', 1) };
export const Fetching = { name: 'Fetching', ...page.example('all', 2) };
export const Done = { name: 'Done', ...page.example('all', 3) };
