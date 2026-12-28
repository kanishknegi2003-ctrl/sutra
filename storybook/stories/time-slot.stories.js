// Made by make.mjs from components/time-slot-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/time-slot.js';
import '../../components/time-slot-docs.js';

const page = stories('time-slot');
export default {
  title: 'Choosing/Time slot',
  ...page.meta,
  parameters: { docs: { description: { component: 'Shows the times people can book, all at once. Use it after a date picker, for tables, deliveries and visits.' } }, actions: { handles: ["slots:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Chosen = { name: 'Chosen', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const Error = { name: 'Error', ...page.example('all', 4) };
export const Disabled = { name: 'Disabled', ...page.example('all', 5) };
export const ChooseOne = { name: 'Choose one', ...page.example('ways', 0) };
export const ExtraCostAtBusyTimes = { name: 'Extra cost at busy times', ...page.example('ways', 1) };
export const WithDatesAndMinutes = { name: 'With dates and minutes', ...page.example('ways', 2) };
export const ChooseMany24HourClock = { name: 'Choose many, 24 hour clock', ...page.example('ways', 3) };
export const NoNamesEvery15Minutes = { name: 'No names, every 15 minutes', ...page.example('ways', 4) };
