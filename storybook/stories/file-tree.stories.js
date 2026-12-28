// Made by make.mjs from components/file-tree-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/file-tree.js';
import '../../components/file-tree-docs.js';

const page = stories('file-tree');
export default {
  title: 'AI coding/File tree',
  ...page.meta,
  parameters: { docs: { description: { component: 'Where it keeps the recipes.' } }, actions: { handles: ["tree:pick"] } },
};
export const Playground = page.playground;
export const FoldersOpen = { name: 'Folders open', ...page.example('all', 0) };
export const FoldersClosed = { name: 'Folders closed', ...page.example('all', 1) };
export const OneChosen = { name: 'One chosen', ...page.example('all', 2) };
export const OnlyTheFiles = { name: 'Only the files', ...page.example('ways', 0) };
