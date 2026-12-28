// Made by make.mjs from components/otp-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/otp.js';
import '../../components/otp-docs.js';

const page = stories('otp');
export default {
  title: 'Typing/OTP',
  ...page.meta,
  parameters: { docs: { description: { component: 'Asks for the code sent to someone’s phone. Each digit gets its own box, and the next box is always ready.' } }, actions: { handles: ["otp:change","otp:complete","otp:edit","otp:resend"] } },
};
export const Playground = page.playground;
export const Empty = { name: 'Empty', ...page.example('all', 0) };
export const Typing = { name: 'Typing', ...page.example('all', 1) };
export const Complete = { name: 'Complete', ...page.example('all', 2) };
export const Error = { name: 'Error', ...page.example('all', 3) };
export const SixDigits = { name: 'Six digits', ...page.example('ways', 0) };
