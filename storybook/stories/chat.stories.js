// Made by make.mjs from components/chat-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/chat.js';
import '../../components/chat-docs.js';

const page = stories('chat');
export default {
  title: 'Paying and delivery/Chat',
  ...page.meta,
  parameters: { docs: { description: { component: 'Talk to the rider, the kitchen or us. Mostly about the cat.' } }, actions: { handles: ["chat:send","chat:retry"] } },
};
export const Playground = page.playground;
export const Online = { name: 'Online', ...page.example('all', 0) };
export const Typing = { name: 'Typing', ...page.example('all', 1) };
export const LastSeen = { name: 'Last seen', ...page.example('all', 2) };
export const Sending = { name: 'Sending', ...page.example('all', 3) };
export const Sent = { name: 'Sent', ...page.example('all', 4) };
export const Delivered = { name: 'Delivered', ...page.example('all', 5) };
export const Read = { name: 'Read', ...page.example('all', 6) };
export const NotSent = { name: 'Not sent', ...page.example('all', 7) };
export const HornAtTheBottom = { name: 'Horn at the bottom', ...page.example('ways', 0) };
export const WithQuickReplies = { name: 'With quick replies', ...page.example('ways', 1) };
export const WithWhatHappened = { name: 'With what happened', ...page.example('ways', 2) };
