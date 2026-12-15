import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';

import { Button } from '.';
import { ArrowDown } from '../Icons';
import Trash from '../Icons/Trash';

const meta = {
    title: 'Atoms/Button',
    component: Button,
    args: { action: fn(), text: 'Button', theme: 'cta' },
    argTypes: {
        theme: { control: 'inline-radio', options: ['cta', 'neutral', 'cancel'] },
        iconPosition: { control: 'inline-radio', options: ['start', 'end'] },
        type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
        icon: { control: false },
    },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CTA: Story = {};
export const Neutral: Story = { args: { theme: 'neutral' } };
export const Cancel: Story = { args: { theme: 'cancel' } };
export const Outline: Story = { args: { outline: true } };
export const Rounded: Story = { args: { rounded: true } };
export const Disabled: Story = { args: { isDisabled: true } };
export const WithIcon: Story = { args: { text: 'Download', icon: <ArrowDown /> } };
export const IconAtEnd: Story = { args: { text: 'Download', icon: <ArrowDown />, iconPosition: 'end' } };
export const IconOnly: Story = { args: { text: undefined, icon: <Trash />, ariaLabel: 'Delete', theme: 'cancel' } };

export const AllThemes: Story = {
    render: (args) => (
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {(['cta', 'neutral', 'cancel'] as const).map((theme) => (
                <React.Fragment key={theme}>
                    <Button {...args} theme={theme} text={theme} />
                    <Button {...args} theme={theme} text={`${theme} outline`} outline />
                    <Button {...args} theme={theme} text={`${theme} disabled`} isDisabled />
                </React.Fragment>
            ))}
        </div>
    ),
};
