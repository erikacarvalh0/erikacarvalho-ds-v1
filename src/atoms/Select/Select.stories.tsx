import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';

import { Select } from '.';

const categories = [
    { value: 'food', label: 'Food' },
    { value: 'transport', label: 'Transport' },
    { value: 'health', label: 'Health' },
    { value: 'leisure', label: 'Leisure' },
];

const meta = {
    title: 'Atoms/Select',
    component: Select,
    args: { name: 'category', label: 'Category', options: categories, onValueChange: fn() },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const StringOptions: Story = { args: { options: ['Option 1', 'Option 2', 'Option 3'] } };
export const WithDefaultValue: Story = { args: { defaultValue: 'health' } };
export const WithPlaceholder: Story = { args: { placeholder: 'Pick a category' } };
export const Required: Story = { args: { isRequired: true } };
export const Disabled: Story = { args: { isDisabled: true, defaultValue: 'food' } };
export const WithError: Story = { args: { fieldError: true } };
export const WithoutVisibleLabel: Story = { args: { label: undefined, ariaLabel: 'Category' } };

export const Controlled: Story = {
    render: (args) => {
        const [value, setValue] = useState('transport');
        return (
            <>
                <Select {...args} value={value} onValueChange={(next) => { setValue(next); args.onValueChange?.(next); }} />
                <p>Value: {value || '(empty)'}</p>
                <button type="button" onClick={() => setValue('')}>Clear</button>
            </>
        );
    },
};
