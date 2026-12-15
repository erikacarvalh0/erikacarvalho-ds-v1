import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Textarea } from '.';

const meta = {
    title: 'Atoms/TextArea',
    component: Textarea,
    args: { name: 'message', label: 'Message' },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Resizable: Story = { args: { resize: true, rows: 5 } };
export const WithError: Story = { args: { fieldError: true } };
