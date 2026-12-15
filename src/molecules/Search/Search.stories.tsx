import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Search } from '.';

const meta = {
    title: 'Molecules/Search',
    component: Search,
    args: { maxSuggestions: 5 },
} satisfies Meta<typeof Search>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
