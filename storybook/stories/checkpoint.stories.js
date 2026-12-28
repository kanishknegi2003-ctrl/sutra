// Made by make.mjs from components/checkpoint-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/chat.js';
import '../../components/checkpoint.js';
import '../../components/checkpoint-docs.js';

const page = stories('checkpoint');
export default {
  title: 'AI output/Checkpoint',
  ...page.meta,
  parameters: { docs: { description: { component: 'Go back to before the onions.' } }, actions: { handles: ["checkpoint:restore"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Restored = { name: 'Restored', ...page.example('all', 1) };
export const InAConversation = { name: 'In a conversation', ...page.example('ways', 0) };
