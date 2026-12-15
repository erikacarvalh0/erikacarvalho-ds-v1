import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Dialog } from '.';
import { Button } from '../../atoms/Button';
import { Info } from '../../atoms/Icons';
import { dialogErrorContent, dialogSuccessContent } from '../../data/example/dialog';

const meta = {
    title: 'Molecules/Dialog',
    component: Dialog,
    args: { isOpen: false, toggleDialog: () => {} },
    argTypes: { theme: { control: 'inline-radio', options: ['default', 'success', 'error'] }, isOpen: { control: false } },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        const toggle = () => setIsOpen((open) => !open);
        return (
            <>
                <Button theme="cta" text="Open dialog" action={toggle} />
                <Dialog {...args} isOpen={isOpen} toggleDialog={toggle} />
            </>
        );
    },
    // Open it, so the story shows the dialog itself.
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: /open dialog/i }));
    },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { title: 'Dialog title', message: 'A short message for the person.' } };
export const Success: Story = { args: { theme: 'success', message: dialogSuccessContent } };
export const Error: Story = { args: { theme: 'error', title: 'We could not send your message', content: [dialogErrorContent] } };
export const WithIconAndActions: Story = {
    args: {
        title: 'New expense',
        icon: <Info />,
        headerActions: <Button theme="neutral" outline text="Import" action={() => {}} />,
        children: <p>Any content, such as a form, goes here.</p>,
    },
};
