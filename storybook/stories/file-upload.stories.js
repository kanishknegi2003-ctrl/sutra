// Made by make.mjs from components/file-upload-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/file-upload.js';
import '../../components/file-upload-docs.js';

const page = stories('file-upload');
export default {
  title: 'Typing/File upload',
  ...page.meta,
  parameters: { docs: { description: { component: 'A place to drop files, with a row for each one.' } }, actions: { handles: ["upload:add","upload:again","upload:remove"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const FilesHangAboveIt = { name: 'Files hang above it', ...page.example('all', 3) };
export const Error = { name: 'Error', ...page.example('all', 4) };
export const Disabled = { name: 'Disabled', ...page.example('all', 5) };
export const FilesOnTheirWayThereAndLost = { name: 'Files on their way, there, and lost', ...page.example('ways', 0) };
export const OneLine = { name: 'One line', ...page.example('ways', 1) };
