import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';

import { NavItem } from '.';
import { Dashboard } from '../Icons';

const meta = {
    title: 'Atoms/NavItem',
    component: NavItem,
    args: { label: 'Overview', href: '#', icon: <Dashboard /> },
    argTypes: { icon: { control: false } },
} satisfies Meta<typeof NavItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Link: Story = {};
export const Active: Story = { args: { active: true } };
export const AsButton: Story = { args: { href: undefined, onClick: fn() } as never };
export const WithoutIcon: Story = { args: { icon: undefined } };
