import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { TabItem, Tabs } from '.';
import { Calendar, Wallet } from '../Icons';

const meta = {
    title: 'Atoms/Tabs',
    component: Tabs,
    args: { title: 'Account sections' },
    render: (args) => (
        <Tabs {...args}>
            <TabItem title="Overview">Overview content</TabItem>
            <TabItem title="Expenses">Expenses content</TabItem>
            <TabItem title="Incomes">Incomes content</TabItem>
        </Tabs>
    ),
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithIcons: Story = {
    render: (args) => (
        <Tabs {...args}>
            <TabItem title="Wallet" icon={<Wallet />}>Wallet content</TabItem>
            <TabItem title="Calendar" icon={<Calendar />}>Calendar content</TabItem>
        </Tabs>
    ),
};
