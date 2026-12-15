import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Carousel, CItem } from '.';
import { Img } from '../../atoms/Img';
import { carouselConfig } from '../../data/example/carousel';

const items = Array.from({ length: 9 }, (_, index) => (
    <CItem key={index}>
        Content {index + 1}
        {index % 2 === 1 && <Img src="/images/test.png" />}
    </CItem>
));

const meta = {
    title: 'Molecules/Carousel',
    component: Carousel,
    args: { title: 'Gallery', config: carouselConfig, children: items },
    argTypes: { children: { control: false } },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnePerPage: Story = { args: { config: { itemsPerPage: 1, dots: true } } };
