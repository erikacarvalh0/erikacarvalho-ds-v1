import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Chart } from '.';
import { chartConfig, chartData, lineConfig, lineData, pieData } from '../../data/example/chart';

const meta = {
    title: 'Atoms/Chart',
    component: Chart,
} satisfies Meta<typeof Chart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = { args: { title: 'Line chart', data: lineData, config: lineConfig } };
export const Bar: Story = { args: { title: 'Bar chart', data: chartData, config: chartConfig } };
export const Column: Story = { args: { title: 'Column chart', data: chartData, config: { ...chartConfig, type: 'column' } } };
export const Pie: Story = { args: { title: 'Pie chart', data: pieData, config: { type: 'pie' } } };
export const Donut: Story = { args: { title: 'Donut chart', data: pieData, config: { type: 'pie', donut: true, centerLabel: 'R$ 1.250' } } };
