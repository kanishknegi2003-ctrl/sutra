// Made by make.mjs from components/app-bar-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/app-bar.js';
import '../../components/app-bar-docs.js';

const page = stories('app-bar');
export default {
  title: 'Finding the way/App bar',
  ...page.meta,
  parameters: { docs: { description: { component: 'The top of a screen: where you are, the way back and one or two actions.' } } },
};
export const Playground = page.playground;
export const Title = { name: 'Title', ...page.example('all', 0) };
export const TitleAndSecondLine = { name: 'Title and second line', ...page.example('all', 1) };
export const InTheMiddle = { name: 'In the middle', ...page.example('all', 2) };
export const LargeTitle = { name: 'Large title', ...page.example('all', 3) };
export const Place = { name: 'Place', ...page.example('all', 4) };
export const Search = { name: 'Search', ...page.example('all', 5) };
export const OnlyATitle = { name: 'Only a title', ...page.example('ways', 0) };
export const AfterScrolling = { name: 'After scrolling', ...page.example('ways', 1) };
