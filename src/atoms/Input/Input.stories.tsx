import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';

import { Input } from '.';

const hasUppercase = (value: string) => Array.from(value).find((character) => character === character.toUpperCase() && character !== character.toLowerCase());
const hasLowercase = (value: string) => Array.from(value).find((character) => character === character.toLowerCase() && character !== character.toUpperCase());
const hasSpecial = (value: string) => Array.from(value).find((character) => /[`!@#$%^&*()_\-+=[\]{};':"\\|,.<>/?~ ]/.test(character));

const meta = {
    title: 'Atoms/Input',
    component: Input,
    args: { name: 'field', label: 'Name', onValueChange: fn() },
    argTypes: {
        type: { control: 'select', options: ['text', 'number', 'date', 'email', 'password', 'month', 'search'] },
    },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {};
export const WithDefaultValue: Story = { args: { defaultValue: 'Erika' } };
export const Required: Story = { args: { isRequired: true } };
export const WithError: Story = { args: { fieldError: true } };
export const CustomValidation: Story = {
    args: {
        label: 'Username',
        validate: (value: string) => (value.length < 3 ? 'Use at least 3 characters.' : undefined),
    },
};
export const Number: Story = { args: { type: 'number', label: 'Age' } };
export const Email: Story = {
    args: { type: 'email', name: 'email', label: 'E-mail' },
    parameters: { docs: { description: { story: 'Suggests e-mail domains after "@".' } } },
};
export const Password: Story = { args: { type: 'password', name: 'password', label: 'Password' } };
export const PasswordWithRules: Story = {
    args: {
        type: 'password',
        name: 'password-rules',
        label: 'Password',
        rules: [
            { text: 'At least 1 uppercase letter', rule: hasUppercase },
            { text: 'At least 1 lowercase letter', rule: hasLowercase },
            { text: 'At least 1 special character', rule: hasSpecial },
        ],
    },
};
