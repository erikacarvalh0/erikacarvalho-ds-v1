import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';

import { Sidebar } from '.';
import { ArrowDown, ArrowUp, Dashboard, Logout, User } from '../../atoms/Icons';

const meta = {
    title: 'Organisms/Sidebar',
    component: Sidebar,
    parameters: { layout: 'fullscreen' },
    args: {
        brand: <strong>ec finance.</strong>,
        navigationLabel: 'Main navigation',
        items: [
            { label: 'Overview', href: '#', icon: <Dashboard />, active: true },
            { label: 'Expenses', href: '#', icon: <ArrowDown /> },
            { label: 'Incomes', href: '#', icon: <ArrowUp /> },
        ],
        footerItems: [
            { label: 'Settings', href: '#', icon: <User /> },
            { label: 'Log out', onClick: fn(), icon: <Logout /> },
        ],
    },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithFooter: Story = { args: { footer: <small>v1.0.0</small> } };
