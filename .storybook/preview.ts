import type { Preview } from '@storybook/react-webpack5';
import '../src/style/default.scss';

const preview: Preview = {
    // A Docs page (props table, every story, usage) for each component.
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
        controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
        // Show accessibility violations in the a11y panel without failing tests yet.
        a11y: { test: 'todo' },
    },
};

export default preview;
