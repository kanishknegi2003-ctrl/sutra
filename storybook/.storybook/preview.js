import '../stories/styles.css';
import './preview.css';
import { withActions } from 'storybook/actions/decorator';
import theme from './theme.js';
import { paint } from '../kit.js';

const screen = (name, width, height) => ({ name, styles: { width: `${width}px`, height: `${height}px` } });

export const renderToCanvas = paint;
export default {
  tags: ['autodocs'],
  decorators: [withActions],
  parameters: {
    layout: 'fullscreen',
    docs: { theme, codePanel: true },
    controls: { expanded: false },
    backgrounds: { disable: true }, // Sutra is dark only for now.
    options: { storySort: { method: '' } },
    viewport: { options: { small: screen('Small phone', 320, 640), phone: screen('Phone', 390, 844), tablet: screen('Tablet', 900, 1100), desktop: screen('Desktop', 1440, 900) } },
  },
};
