// Behavioural contract of Select inside native forms, run against the built package (npm run prepack first).
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');

const dom = new JSDOM('<!doctype html><html><body></body></html>', { pretendToBeVisual: true });
for (const key of ['window', 'document', 'navigator', 'HTMLElement', 'HTMLInputElement', 'Node', 'MutationObserver', 'getComputedStyle']) {
    globalThis[key] = key === 'window' ? dom.window : dom.window[key];
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
// Option scrolling relies on layout APIs jsdom does not implement.
dom.window.HTMLElement.prototype.scrollIntoView = () => {};

const React = require('react');
const { createRoot } = require('react-dom/client');
const { act } = React;
const { Select } = require('@erikacarvalho/design-system');

const h = React.createElement;
const methods = [
    { value: 'PIX', label: 'Pix' },
    { value: 'CREDIT', label: 'Crédito' },
    { value: 'DEBIT', label: 'Débito' },
];

function mount(element) {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => root.render(element));
    return {
        container,
        rerender: next => act(() => root.render(next)),
        unmount: () => { act(() => root.unmount()); container.remove(); },
    };
}

const combobox = container => container.querySelector('[role="combobox"]');
const form = container => container.querySelector('form');
const formValue = (container, name) => new dom.window.FormData(form(container)).get(name);

function choose(container, label) {
    act(() => combobox(container).click());
    const option = [...container.querySelectorAll('[role="option"]')].find(item => item.textContent === label);
    assert.ok(option, `option ${label} should be listed`);
    act(() => option.click());
}

// Mirrors a real pointer selection: mousedown moves focus off the combobox unless it is prevented.
function chooseWithPointer(container, label) {
    const field = combobox(container);
    act(() => { field.focus(); field.click(); });
    const option = [...container.querySelectorAll('[role="option"]')].find(item => item.textContent === label);
    assert.ok(option, `option ${label} should be listed`);
    act(() => {
        const keepsFocus = !option.dispatchEvent(new dom.window.MouseEvent('mousedown', { bubbles: true, cancelable: true }));
        if (!keepsFocus) field.blur();
    });
    const current = [...container.querySelectorAll('[role="option"]')].find(item => item.textContent === label);
    assert.ok(current, `option ${label} should still be listed after mousedown`);
    act(() => current.click());
}

const tests = [];
const test = (name, run) => tests.push({ name, run });

test('submits option identifiers instead of labels', () => {
    const view = mount(h('form', null, h(Select, { name: 'method', label: 'Forma', options: methods, defaultValue: 'PIX' })));
    assert.equal(combobox(view.container).value, 'Pix');
    assert.equal(formValue(view.container, 'method'), 'PIX');
    choose(view.container, 'Crédito');
    assert.equal(combobox(view.container).value, 'Crédito');
    assert.equal(formValue(view.container, 'method'), 'CREDIT');
    // Floating label styles use `.input + .label`.
    assert.equal(combobox(view.container).nextElementSibling.tagName, 'LABEL');
    view.unmount();
});

test('keeps string options submitting their text', () => {
    const view = mount(h('form', null, h(Select, { name: 'month', options: ['Janeiro', 'Fevereiro'] })));
    choose(view.container, 'Fevereiro');
    assert.equal(formValue(view.container, 'month'), 'Fevereiro');
    view.unmount();
});

test('supports controlled values', () => {
    const changes = [];
    const render = value => h('form', null, h(Select, { name: 'method', options: methods, value, onValueChange: next => changes.push(next) }));
    const view = mount(render('PIX'));
    choose(view.container, 'Débito');
    assert.deepEqual(changes, ['DEBIT']);
    view.rerender(render('DEBIT'));
    assert.equal(combobox(view.container).value, 'Débito');
    view.rerender(render('CREDIT'));
    assert.equal(combobox(view.container).value, 'Crédito');
    assert.equal(formValue(view.container, 'method'), 'CREDIT');
    assert.deepEqual(changes, ['DEBIT'], 'external updates must not echo through onValueChange');
    view.unmount();
});

test('restores the default selection on form reset', () => {
    const view = mount(h('form', null, h(Select, { name: 'method', options: methods, defaultValue: 'PIX' })));
    choose(view.container, 'Débito');
    act(() => form(view.container).reset());
    assert.equal(combobox(view.container).value, 'Pix');
    assert.equal(formValue(view.container, 'method'), 'PIX');
    view.unmount();
});

test('blocks native submission while a required field is empty', () => {
    const view = mount(h('form', null, h(Select, { name: 'method', options: methods, isRequired: true, placeholder: 'Escolha' })));
    assert.equal(combobox(view.container).placeholder, 'Escolha');
    assert.equal(form(view.container).checkValidity(), false);
    choose(view.container, 'Pix');
    assert.equal(form(view.container).checkValidity(), true);
    view.unmount();
});

test('lets a pointer pick an option in an empty required field', () => {
    const view = mount(h('form', null, h(Select, { name: 'method', options: methods, isRequired: true, placeholder: 'Escolha' })));
    chooseWithPointer(view.container, 'Crédito');
    assert.equal(combobox(view.container).value, 'Crédito');
    assert.equal(formValue(view.container, 'method'), 'CREDIT');
    view.unmount();
});

test('lists options again after leaving a required field empty', () => {
    const view = mount(h('form', null, h(Select, { name: 'method', options: methods, isRequired: true })));
    const field = combobox(view.container);
    act(() => { field.focus(); field.blur(); });
    assert.equal(field.getAttribute('aria-invalid'), 'true');
    act(() => field.click());
    const labels = [...view.container.querySelectorAll('[role="option"]')].map(item => item.textContent);
    assert.deepEqual(labels, ['Pix', 'Crédito', 'Débito']);
    view.unmount();
});

test('treats an empty identifier as a real option', () => {
    const options = [{ value: '', label: 'Sem categoria' }, { value: 'c1', label: 'Mercado' }];
    const view = mount(h('form', null, h(Select, { name: 'categoryId', options, defaultValue: '' })));
    assert.equal(combobox(view.container).value, 'Sem categoria');
    choose(view.container, 'Mercado');
    choose(view.container, 'Sem categoria');
    assert.equal(formValue(view.container, 'categoryId'), '');
    view.unmount();
});

test('disables interaction and submission', () => {
    const view = mount(h('form', null, h(Select, { name: 'method', options: methods, defaultValue: 'PIX', isDisabled: true })));
    assert.equal(combobox(view.container).disabled, true);
    act(() => combobox(view.container).click());
    assert.equal(view.container.querySelector('[role="listbox"]'), null);
    assert.equal(formValue(view.container, 'method'), null);
    view.unmount();
});

test('exposes combobox semantics', () => {
    const view = mount(h('form', null, h(Select, { name: 'status', id: 'status', ariaLabel: 'Status', options: methods, defaultValue: 'CREDIT' })));
    const field = combobox(view.container);
    assert.equal(field.id, 'status');
    assert.equal(field.getAttribute('aria-label'), 'Status');
    assert.equal(field.getAttribute('aria-expanded'), 'false');
    act(() => field.click());
    const listbox = view.container.querySelector('[role="listbox"]');
    assert.equal(field.getAttribute('aria-controls'), listbox.id);
    assert.equal(field.getAttribute('aria-expanded'), 'true');
    const selected = [...listbox.querySelectorAll('[role="option"][aria-selected="true"]')].map(item => item.textContent);
    assert.deepEqual(selected, ['Crédito']);
    view.unmount();
});

test('shows the default label once options arrive', () => {
    const render = options => h('form', null, h(Select, { name: 'cardId', options, defaultValue: 'card-2' }));
    const view = mount(render([]));
    assert.equal(combobox(view.container).value, '');
    view.rerender(render([{ value: 'card-1', label: 'Nubank' }, { value: 'card-2', label: 'Itaú' }]));
    assert.equal(combobox(view.container).value, 'Itaú');
    assert.equal(formValue(view.container, 'cardId'), 'card-2');
    view.unmount();
});

let failed = 0;
for (const { name, run } of tests) {
    try {
        run();
        console.log(`ok - ${name}`);
    } catch (error) {
        failed += 1;
        console.error(`not ok - ${name}\n${error.stack}`);
    }
}
if (failed) process.exitCode = 1;
