// Made by make.mjs from components/voice-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/prompt-input.js';
import '../../components/voice.js';
import '../../components/voice-docs.js';

const page = stories('voice');
export default {
  title: 'AI input/Voice input',
  ...page.meta,
  parameters: { docs: { description: { component: 'Say it with your mouth full. It understands.' } }, actions: { handles: ["voice:write","voice:cancel","voice:done","voice:talk","voice:mute","voice:end"] } },
};
export const Playground = page.playground;
export const Idle = { name: 'Idle', ...page.example('all', 0) };
export const Listening = { name: 'Listening', ...page.example('all', 1) };
export const Thinking = { name: 'Thinking', ...page.example('all', 2) };
export const YourTurnToTalk = { name: 'Your turn to talk', ...page.example('all', 3) };
export const TheAITalks = { name: 'The AI talks', ...page.example('all', 4) };
export const Muted = { name: 'Muted', ...page.example('all', 5) };
