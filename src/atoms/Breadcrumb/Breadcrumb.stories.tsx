import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Breadcrumb } from '.';
import { categories } from '../../data/example/breadcrumb';

const meta = {
    title: 'Atoms/Breadcrumb',
    component: Breadcrumb,
    args: { data: categories, selectedId: 3 },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const FirstLevel: Story = { args: { selectedId: 1 } };
