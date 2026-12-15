import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Pagination } from '.';

const allItems = Array.from({ length: 42 }, (_, index) => `Item ${index + 1}`);

const meta = {
    title: 'Atoms/Pagination',
    component: Pagination,
    args: { allItems, config: { itemsPerPage: 5, maxPagesNums: 5 }, visibleItemsState: undefined },
    render: (args) => {
        const visibleItemsState = useState(allItems.slice(0, args.config.itemsPerPage));
        return (
            <>
                <ul>{visibleItemsState[0].map((item) => <li key={item}>{item}</li>)}</ul>
                <Pagination {...args} visibleItemsState={visibleItemsState} />
            </>
        );
    },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Numbers: Story = {};
export const Arrows: Story = { args: { config: { itemsPerPage: 5, maxPagesNums: 5, arrows: true } } };
export const Dots: Story = { args: { config: { itemsPerPage: 5, maxPagesNums: 5, dots: true, arrows: true } } };
export const PreviousNextOnly: Story = { args: { config: { itemsPerPage: 5, maxPagesNums: 0 } } };
