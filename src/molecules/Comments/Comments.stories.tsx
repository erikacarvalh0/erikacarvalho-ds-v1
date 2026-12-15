import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Comments } from '.';
import { comments } from '../../data/example/comments';

const meta = {
    title: 'Molecules/Comments',
    component: Comments,
    args: { comments },
} satisfies Meta<typeof Comments>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
