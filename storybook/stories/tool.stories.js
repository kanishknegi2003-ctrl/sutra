// Made by make.mjs from components/tool-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/tool-docs.js';

const page = stories('tool');
export default {
  title: 'AI activity/Tool',
  ...page.meta,
  parameters: { docs: { description: { component: 'One tool it used, and what came out.' } }, actions: { handles: ["fold:change"] } },
};
export const Playground = page.playground;
export const Waiting = { name: 'Waiting', ...page.example('all', 0) };
export const Running = { name: 'Running', ...page.example('all', 1) };
export const Done = { name: 'Done', ...page.example('all', 2) };
export const Failed = { name: 'Failed', ...page.example('all', 3) };
export const WhatItSentAndGot = { name: 'What it sent and got', ...page.example('ways', 0) };
export const WhyItFailed = { name: 'Why it failed', ...page.example('ways', 1) };
