import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';

import { Header } from '.';
import { Button } from '../../atoms/Button';
import { ArrowDown, ArrowUp, Dashboard, Logout, Wallet } from '../../atoms/Icons';
import { headerContent, headerLinks } from '../../data/example/header';

const appLinks = [
    { href: '/', text: 'Overview', icon: <Dashboard />, isActive: true },
    { href: '/expenses', text: 'Expenses', icon: <ArrowDown /> },
    { href: '/incomes', text: 'Incomes', icon: <ArrowUp /> },
    { href: '/investments', text: 'Investments', icon: <Wallet /> },
];

const meta = {
    title: 'Organisms/Header',
    component: Header,
    parameters: { layout: 'fullscreen' },
    args: { title: 'About the project', content: headerContent, links: headerLinks, routerContext: undefined },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Site: Story = {};
export const AppSidebar: Story = {
    args: {
        isFixed: true,
        title: 'EC Finance',
        content: undefined,
        logo: <span>ec finance.</span>,
        logoHref: '/',
        links: appLinks,
        routerContext: fn(),
        footerContent: <Button theme="neutral" action={fn()}><Logout aria-hidden="true" /> Log out</Button>,
    },
};
