import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Table } from '.';
import { TCol } from './TCol';

const data = Array.from({ length: 12 }, (_, index) => ({
    date: `2026-12-${String(index + 1).padStart(2, '0')}`,
    description: `Expense ${index + 1}`,
    category: ['Food', 'Transport', 'Health'][index % 3],
    amount: `R$ ${(index + 1) * 37},00`,
}));

const columns = (
    <>
        <TCol id="date" sort>Date</TCol>
        <TCol id="description">Description</TCol>
        <TCol id="category" sort>Category</TCol>
        <TCol id="amount">Amount</TCol>
    </>
);

const meta = {
    title: 'Molecules/Table',
    component: Table,
    args: { data, children: columns.props.children },
    argTypes: { children: { control: false } },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Paginated: Story = { args: { paginationConfig: { itemsPerPage: 5, maxPagesNums: 5 } } };
export const Compact: Story = {
    args: { paginationConfig: { itemsPerPage: 5, maxPagesNums: 0 } },
    parameters: { docs: { description: { story: 'Previous/next only, as ec-finance uses it.' } } },
};
