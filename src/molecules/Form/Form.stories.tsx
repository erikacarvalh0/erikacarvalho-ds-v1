import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';

import { Form } from '.';
import { Input } from '../../atoms/Input';
import { Select } from '../../atoms/Select';
import { Textarea } from '../../atoms/TextArea';

const meta = {
    title: 'Molecules/Form',
    component: Form,
    args: { handleSubmit: fn(), buttonText: 'Send', children: <></> },
    argTypes: { children: { control: false } },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Login: Story = {
    args: {
        buttonText: 'Log in',
        children: [
            <Input key="email" isRequired type="email" name="email" label="E-mail" />,
            <Input key="password" isRequired type="password" name="password" label="Password" />,
        ],
    },
};

export const Contact: Story = {
    args: {
        children: [
            <Input key="name" isRequired name="name" label="Name" />,
            <Select key="subject" isRequired name="subject" label="Subject" options={['Work', 'Feedback', 'Other']} />,
            <Textarea key="message" name="message" label="Message" />,
        ],
    },
};
