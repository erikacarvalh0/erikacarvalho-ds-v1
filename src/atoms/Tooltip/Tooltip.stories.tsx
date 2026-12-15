import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Tooltip } from '.';

const meta = {
    title: 'Atoms/Tooltip',
    component: Tooltip,
    args: { children: [<span key="text">Short explanation</span>] },
    decorators: [(Story) => <div style={{ position: 'relative', paddingTop: 80 }}><Story /></div>],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Highlight: Story = { args: { highlight: true } };
