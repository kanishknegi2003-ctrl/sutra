// Made by make.mjs from components/confirmation-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/confirmation.js';
import '../../components/confirmation-docs.js';

const page = stories('confirmation');
export default {
  title: 'AI activity/Confirmation',
  ...page.meta,
  parameters: { docs: { description: { component: 'It asks before it touches your money.' } }, actions: { handles: ["confirm:answer","confirm:undo"] } },
};
export const Playground = page.playground;
export const Asking = { name: 'Asking', ...page.example('all', 0) };
export const Allowed = { name: 'Allowed', ...page.example('all', 1) };
export const Refused = { name: 'Refused', ...page.example('all', 2) };
export const CanTBeUndone = { name: 'Can’t be undone', ...page.example('ways', 0) };
export const WithDonTAskAgain = { name: 'With “Don’t ask again”', ...page.example('ways', 1) };
