import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Audio } from '.';

const meta = {
    title: 'Molecules/Audio',
    component: Audio,
    args: { src: '/audios/example.ogg', title: 'Example audio' },
} satisfies Meta<typeof Audio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AllControls: Story = { args: { theme: 'highlight', forward: true, rewind: true, download: true } };
