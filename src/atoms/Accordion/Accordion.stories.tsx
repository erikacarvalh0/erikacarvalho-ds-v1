import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Accordion } from '.';

const meta = {
    title: 'Atoms/Accordion',
    component: Accordion,
    args: { title: 'More information', children: <p>Hidden content shown when the accordion is open.</p> },
    argTypes: { size: { control: 'inline-radio', options: [undefined, 'large', 'small'] } },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithArrow: Story = { args: { hasArrow: true } };
export const OpenByDefault: Story = { args: { defaultOpen: true, hasArrow: true } };
export const Acqua: Story = { args: { acqua: true, hasArrow: true } };
export const Pink: Story = { args: { pink: true, hasArrow: true } };
export const Small: Story = { args: { size: 'small', hasArrow: true } };
