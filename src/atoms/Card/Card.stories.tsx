import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';

import { Card, CardContainer } from '.';

const text =
    'Learn functional programming concepts through practical examples, building your own library and operators.';

const meta = {
    title: 'Atoms/Card',
    component: Card,
    args: { title: 'Reading list', subtitle: 'Functional JavaScript', text },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutHeader: Story = { args: { title: undefined, subtitle: undefined } };
export const WithButton: Story = { args: { button: { action: fn(), text: 'Read more', theme: 'cta' } } };
export const WithLink: Story = { args: { link: { href: '#', text: 'Read more' } } };
export const WithList: Story = { args: { list: [{ text: 'Closures' }, { text: 'Currying' }, { text: 'Composition' }] } };
export const WithImage: Story = { args: { img: { src: '/images/test.png', srcmobile: '/images/test-mobile.png', media: 768 } } };
export const WithChildren: Story = { args: { text: undefined, children: <p>Any content goes here.</p> } };

export const Grid: Story = {
    render: (args) => (
        <CardContainer>
            <Card {...args} />
            <Card {...args} button={{ action: fn(), text: 'Read more' }} />
            <Card {...args} link={{ href: '#', text: 'Read more' }} />
        </CardContainer>
    ),
};
