// Made by make.mjs from components/prompt-input-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/prompt-input.js';
import '../../components/voice.js';
import '../../components/prompt-input-docs.js';

const page = stories('prompt-input');
export default {
  title: 'AI input/Prompt input',
  ...page.meta,
  parameters: { docs: { description: { component: 'Ask the AI for anything, and bring your own files.' } }, actions: { handles: ["prompt:send","prompt:stop","prompt:files","su:close"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Focused = { name: 'Focused', ...page.example('all', 1) };
export const Working = { name: 'Working', ...page.example('all', 2) };
export const Disabled = { name: 'Disabled', ...page.example('all', 3) };
export const WithFiles = { name: 'With files', ...page.example('ways', 0) };
export const Small = { name: 'Small', ...page.example('ways', 1) };
