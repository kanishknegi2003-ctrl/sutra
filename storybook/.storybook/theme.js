// Storybook's own frame in Sutra's colours. It can't read css tokens, so these are the hexes of the semantic ones named beside them.
import { create } from 'storybook/theming/create';

export default create({
  base: 'dark',
  brandTitle: 'Sutra', brandImage: 'assets/mark-white.png', brandTarget: '_self',
  fontBase: '"Space Grotesk", system-ui, sans-serif', fontCode: 'Menlo, ui-monospace, monospace',
  colorPrimary: '#F2A541', colorSecondary: '#F2A541', // surface-brand-primary
  appBg: '#090F16', appContentBg: '#0E1319', appPreviewBg: '#0E1319', appHoverBg: '#313D49', appBorderColor: '#313D49', appBorderRadius: 8, // the website's top bar, surface-extra-dark, surface-extra-bold
  textColor: '#F6F7F9', textInverseColor: '#1D242B', textMutedColor: '#91A3B5', // text-default, text-on-surface-dark, text-body-2
  barBg: '#090F16', barTextColor: '#B3BFCC', barHoverColor: '#F6F7F9', barSelectedColor: '#F2A541',
  buttonBg: '#1D242B', buttonBorder: '#3F4F5F', booleanBg: '#1D242B', booleanSelectedBg: '#3F4F5F',
  inputBg: '#1D242B', inputBorder: '#52667A', inputTextColor: '#F6F7F9', inputBorderRadius: 8, // surface-default, border-bold
});
