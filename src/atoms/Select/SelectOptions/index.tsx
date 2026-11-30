import React from "react"
import classNames from "classnames"

import { iSelectOptions } from "../../../interfaces/atoms"

import './index.scss'

export const SelectOptions = ({ optionsRef, showOptions, onClick, onMouseEnter, selectedOption, options, hasError, id, selectedLabel }: iSelectOptions) => {
    return (showOptions) 
    ? ( <ul ref={optionsRef} id={id} role="listbox" className={classNames("option__container", { "has-focus": selectedOption > -1 })} onMouseEnter={onMouseEnter}>
            { hasError && <li className="option disabled" aria-disabled="true">Não existe a opção desejada</li>}
            { !hasError && options.map((option: string, index: number) =>  (
                <li 
                    role="option"
                    id={id ? `${id}-option-${index}` : undefined}
                    aria-selected={option === selectedLabel}
                    // Keep focus on the combobox: otherwise its blur validation runs before the click lands.
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={onClick}
                    className={classNames("option", {
                        "focus": selectedOption === index, 
                    })} 
                    key={`option-${index}`}
                >
                    {option}
                </li>
            ))}
        </ul> )
    : <></>
}
