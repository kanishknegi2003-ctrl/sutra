// Made by make.mjs from components/dialog-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/overlay-docs.js';
import '../../components/dialog-docs.js';

const page = stories('dialog');
export default {
  title: 'On top of the page/Dialog',
  ...page.meta,
  parameters: { docs: { description: { component: 'Stops everything to ask one question. Use it when the answer matters.' } } },
};
export const Playground = page.playground;
export const Question = { name: 'Question', ...page.example('all', 0) };
export const Delete = { name: 'Delete', ...page.example('all', 1) };
export const Form = { name: 'Form', ...page.example('all', 2) };
export const Picture = { name: 'Picture', ...page.example('all', 3) };
export const Icon = { name: 'Icon', ...page.example('all', 4) };
export const WithoutACloseButton = { name: 'Without a close button', ...page.example('ways', 0) };
export const WideButtons = { name: 'Wide buttons', ...page.example('ways', 1) };
