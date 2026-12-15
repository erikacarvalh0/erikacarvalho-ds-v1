import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';

import { Link } from '.';

const meta = {
    title: 'Atoms/Link',
    component: Link,
    args: { href: '#', text: 'Read more' },
    argTypes: { theme: { control: 'inline-radio', options: ['default', 'highlight', 'alert', 'light'] } },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Highlight: Story = { args: { theme: 'highlight' } };
export const Alert: Story = { args: { theme: 'alert' } };
export const Light: Story = { args: { theme: 'light' }, globals: { backgrounds: { value: 'dark' } } };
export const External: Story = { args: { href: 'https://erikacarvalho.dev', target: '_blank', text: 'erikacarvalho.dev' } };
export const WithRouter: Story = {
    args: { href: '/expenses', routerContext: fn() },
    parameters: { docs: { description: { story: 'With `routerContext`, internal links render a button that calls it.' } } },
};
