// Made by make.mjs from components/message-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/message.js';
import '../../components/message-docs.js';

const page = stories('message');
export default {
  title: 'AI output/Message',
  ...page.meta,
  parameters: { docs: { description: { component: 'What it says, and what you can do about it.' } }, actions: { handles: ["answer:rate","answer:again","answer:older"] } },
};
export const Playground = page.playground;
export const Writing = { name: 'Writing', ...page.example('all', 0) };
export const Done = { name: 'Done', ...page.example('all', 1) };
export const Stopped = { name: 'Stopped', ...page.example('all', 2) };
export const Failed = { name: 'Failed', ...page.example('all', 3) };
export const WithOlderAnswers = { name: 'With older answers', ...page.example('ways', 0) };
export const ABadOne = { name: 'A bad one', ...page.example('ways', 1) };
