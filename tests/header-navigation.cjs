// A menu link must navigate on the first click, run against the built package (npm run prepack first).
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');

const dom = new JSDOM('<!doctype html><html><body></body></html>', { pretendToBeVisual: true });
for (const key of ['window', 'document', 'navigator', 'HTMLElement', 'Node', 'MutationObserver', 'getComputedStyle']) {
    globalThis[key] = key === 'window' ? dom.window : dom.window[key];
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
// The Header's Dialog calls <dialog> methods that jsdom does not implement.
dom.window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
dom.window.HTMLDialogElement.prototype.close = function () { this.open = false; };

const React = require('react');
const { createRoot } = require('react-dom/client');
const { act } = React;
const { Header, Link } = require('@erikacarvalho/design-system');

const h = React.createElement;

function mount(element) {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => root.render(element));
    return { container, rerender: next => act(() => root.render(next)) };
}

// Header: focusing a menu link opens the menu (a re-render) between mousedown and click.
{
    const visited = [];
    const links = [
        { text: 'Despesas', href: '/expenses', icon: h('svg', null) },
        { text: 'Cartões', href: '/cards', icon: h('svg', null) },
    ];
    const { container } = mount(h(Header, { title: 'App', links, routerContext: href => visited.push(href) }));
    const link = [...container.querySelectorAll('.header__menu-link')].find(item => item.textContent === 'Cartões');
    const label = link.querySelector('span:last-child');

    act(() => label.dispatchEvent(new dom.window.MouseEvent('mousedown', { bubbles: true })));
    act(() => link.focus());
    assert.equal(container.querySelector('.header__toggle').checked, true, 'focus opens the menu');
    assert.ok(label.isConnected, 'the link content survives the re-render caused by opening the menu');

    act(() => label.click());
    assert.deepEqual(visited, ['/cards'], 'the first click navigates');
}

// Link: content keeps its DOM nodes across parent re-renders.
{
    const view = mount(h(Link, { href: '/a', text: 'A' }, h('span', null, 'Conteúdo')));
    const span = view.container.querySelector('span');
    view.rerender(h(Link, { href: '/a', text: 'A', className: 'other' }, h('span', null, 'Conteúdo')));
    assert.equal(view.container.querySelector('span'), span, 'same node after re-render');

    const plain = mount(h(Link, { href: '/b', text: 'Só texto' }));
    assert.equal(plain.container.querySelector('a').textContent, 'Só texto', 'text is the content without children');
}

console.log('header-navigation: ok');
