import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

import * as Icons from '.';

const meta = {
    title: 'Atoms/Icons',
    parameters: { docs: { description: { component: 'Every icon exported from `@erikacarvalho/design-system/Icons`.' } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gallery: Story = {
    render: () => (
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 16, listStyle: 'none', padding: 0 }}>
            {Object.entries(Icons).map(([name, Icon]) => {
                const Component = Icon as React.ComponentType<{ title?: string }>;
                return (
                    <li key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, fontSize: 12 }}>
                        <span style={{ width: 32, height: 32, display: 'inline-flex' }}><Component /></span>
                        <code>{name}</code>
                    </li>
                );
            })}
        </ul>
    ),
};
