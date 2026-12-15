import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Img } from '.';

const meta = {
    title: 'Atoms/Img',
    component: Img,
    args: { src: '/images/test.png' },
} satisfies Meta<typeof Img>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Responsive: Story = { args: { srcmobile: '/images/test-mobile.png', media: 768 } };
export const MaxWidth: Story = { args: { maxWidth: 240 } };
