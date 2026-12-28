// Made by make.mjs from components/date-picker-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/date-picker.js';
import '../../components/date-picker-docs.js';

const page = stories('date-picker');
export default {
  title: 'Choosing/Date picker',
  ...page.meta,
  parameters: { docs: { description: { component: 'Opens a calendar to choose a day, or a first and last day. Use it for bookings, deliveries and stays.' } }, actions: { handles: ["date:change","date:open"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Filled = { name: 'Filled', ...page.example('all', 2) };
export const Error = { name: 'Error', ...page.example('all', 3) };
export const Disabled = { name: 'Disabled', ...page.example('all', 4) };
export const OneDayWithPastDaysBlocked = { name: 'One day, with past days blocked', ...page.example('open', 0) };
export const FirstAndLastDay = { name: 'First and last day', ...page.example('open', 1) };
export const ChoosingAYear = { name: 'Choosing a year', ...page.example('open', 2) };
