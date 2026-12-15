import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { List } from '.';

const items = [{ text: 'At least 8 characters' }, { text: 'One uppercase letter' }, { text: 'One number' }];

const meta = {
    title: 'Atoms/List',
    component: List,
    args: { items },
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithStatus: Story = {
    args: { status: { 0: true, 1: false, 2: true }, validateError: true },
    parameters: { docs: { description: { story: 'Used by Input to show which password rules pass.' } } },
};
