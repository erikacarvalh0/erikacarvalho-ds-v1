import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Video } from '.';

const meta = {
    title: 'Molecules/Video',
    component: Video,
    args: { src: '/videos/example.mp4', title: 'Example video' },
} satisfies Meta<typeof Video>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AllControls: Story = { args: { theme: 'highlight', forward: true, rewind: true, download: true, fullScreen: true } };
