import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Tags } from '.';

const meta = {
    title: 'Molecules/Tags',
    component: Tags,
    parameters: { docs: { description: { component: 'Type a tag and pause: it is added to the list.' } } },
} satisfies Meta<typeof Tags>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const CustomLabel: Story = { args: { label: 'Trip tags' } };
