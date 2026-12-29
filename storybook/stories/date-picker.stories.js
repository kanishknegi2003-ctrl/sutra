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
export const OneDayDefault = { name: 'One day, default', ...page.example('all', 0) };
export const OneDayHover = { name: 'One day, hover', ...page.example('all', 1) };
export const OneDayFilled = { name: 'One day, filled', ...page.example('all', 2) };
export const OneDayError = { name: 'One day, error', ...page.example('all', 3) };
export const OneDayDisabled = { name: 'One day, disabled', ...page.example('all', 4) };
export const RangeDefault = { name: 'Range, default', ...page.example('all', 5) };
export const RangeHover = { name: 'Range, hover', ...page.example('all', 6) };
export const RangeFilled = { name: 'Range, filled', ...page.example('all', 7) };
export const RangeError = { name: 'Range, error', ...page.example('all', 8) };
export const RangeDisabled = { name: 'Range, disabled', ...page.example('all', 9) };
export const OneDayWithPastDaysBlocked = { name: 'One day, with past days blocked', ...page.example('open', 0) };
export const CheckInAndCheckOutWithNightsThatAreTaken = { name: 'Check in and check out, with nights that are taken', ...page.example('open', 1) };
export const ABankStatementWithQuickPicks = { name: 'A bank statement, with quick picks', ...page.example('open', 2) };
export const ChoosingAYear = { name: 'Choosing a year', ...page.example('open', 3) };
