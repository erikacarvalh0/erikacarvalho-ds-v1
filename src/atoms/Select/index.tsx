import React, { useEffect, useRef, useState } from "react"
import classNames from "classnames"

import { iSelect } from "../../interfaces/atoms"

import { SelectOptions } from "./SelectOptions"
import { useSelect } from "./hook"

import './index.scss'

const REQUIRED_MESSAGE = 'Selecione uma opção.'

export const Select = ({
    label,
    name,
    customClass,
    options,
    fieldError = false,
    defaultValue = '',
    value: controlledValue,
    isRequired = false,
    isDisabled = false,
    placeholder,
    id,
    ariaLabel,
    onValueChange
}: iSelect) => {
    const entries = options.map(option => typeof option === 'string' ? { value: option, label: option } : option)
    const labelsKey = entries.map(option => option.label).join('\u0000')
    const isControlled = controlledValue !== undefined
    const [selectedValue, setSelectedValue] = useState(isControlled ? controlledValue : defaultValue)
    const currentValue = isControlled ? controlledValue : selectedValue
    const lastValueRef = useRef(currentValue)
    const inputRef = useRef<HTMLInputElement>(null)
    const usesIdentifiers = options.some(option => typeof option !== 'string')

    const labelFor = (optionValue: string) => entries.find(option => option.value === optionValue)?.label ?? ''

    function handleSelection(label: string) {
        const nextValue = entries.find(option => option.label === label)?.value ?? ''
        if (nextValue === lastValueRef.current) return

        lastValueRef.current = nextValue
        setSelectedValue(nextValue)
        onValueChange?.(nextValue)
    }

    const {
        handleBlur,
        randId,
        optionsRef,
        filteredOptions,
        value,
        showOptions,
        hasError,
        selectedOption,
        changeValue,
        handleClickOption,
        handleClickClose,
        handleKeyUp,
        handleMouseContainer,
        handleShowOptions,
        replaceValue
    } = useSelect(fieldError, entries.map(option => option.label), labelFor(currentValue), handleSelection, isRequired, isDisabled)

    const fieldId = id ?? `input-${name}-${randId}`
    const listboxId = `${fieldId}-listbox`

    // Controlled updates coming from the consumer, and labels that only exist once options load.
    useEffect(() => {
        const valueChanged = currentValue !== lastValueRef.current
        const labelMissing = !value && !!labelFor(currentValue)

        if (valueChanged || labelMissing) {
            lastValueRef.current = currentValue
            replaceValue(labelFor(currentValue))
        }
    }, [currentValue, labelsKey])

    // Native form reset restores the initial selection of uncontrolled fields.
    useEffect(() => {
        const form = inputRef.current?.form
        if (!form || isControlled) return

        const handleReset = () => {
            lastValueRef.current = defaultValue
            setSelectedValue(defaultValue)
            replaceValue(labelFor(defaultValue))
        }

        form.addEventListener('reset', handleReset)
        return () => form.removeEventListener('reset', handleReset)
    }, [isControlled, defaultValue, labelsKey])

    // Hidden inputs are skipped by constraint validation, so the visible field carries it.
    useEffect(() => {
        inputRef.current?.setCustomValidity(isRequired && !currentValue ? REQUIRED_MESSAGE : '')
    }, [isRequired, currentValue])

    return (
    <>
        <div className={classNames("input-container", customClass, {"top-element": showOptions, disabled: isDisabled})}>
            <input
                ref={inputRef}
                value={value}
                onKeyUp={handleKeyUp}
                onBlur={handleBlur}
                onChange={changeValue}
                type="text"
                role="combobox"
                autoComplete="off"
                aria-autocomplete="list"
                aria-expanded={showOptions}
                aria-controls={listboxId}
                aria-activedescendant={showOptions && selectedOption > -1 ? `${listboxId}-option-${selectedOption}` : undefined}
                aria-label={ariaLabel}
                onClick={handleShowOptions}
                name={usesIdentifiers ? undefined : name}
                required={isRequired}
                disabled={isDisabled}
                placeholder={placeholder}
                aria-required={isRequired}
                aria-invalid={hasError}
                id={fieldId}
                className={classNames("input", "select", { filled: !!value || !!placeholder, error: hasError})}
            />

            {/* The label must stay adjacent to the visible input: `.input + .label` drives the floating style. */}
            {label && <label className="label" htmlFor={fieldId}>{label}</label>}
            {usesIdentifiers && <input type="hidden" name={name} value={currentValue} disabled={isDisabled} />}

            { showOptions &&
                <SelectOptions
                    id={listboxId}
                    options={filteredOptions}
                    optionsRef={optionsRef}
                    onClick={handleClickOption}
                    onMouseEnter={handleMouseContainer}
                    selectedOption={selectedOption}
                    selectedLabel={labelFor(currentValue)}
                    hasError={hasError}
                    showOptions={showOptions}
                />
            }

            <button type="button" className={classNames("input__btn-select", { "open": showOptions})} aria-expanded={showOptions} aria-controls={listboxId} aria-label="Alterar visibilidade das opções" onClick={handleShowOptions} disabled={isDisabled} tabIndex={-1}>
            </button>
        </div>

        { showOptions &&  <div onClick={handleClickClose} className="option__bg"></div> }
    </>
)}
