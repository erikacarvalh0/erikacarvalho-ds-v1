import React from "react"
import classNames from "classnames"
import { iLink } from "../../interfaces/atoms"
import './index.scss'

export const Link =({href, target, text, theme = "default", children, routerContext, customClass, preserveHover = false, ...props}: iLink) => {
    const linkProps = {
        className: classNames("link", theme, customClass, {"no-hover": children && !preserveHover}),
        title: text
    }

    // Rendered inline, not as a nested component: a component declared here would be a new
    // type on every render, so React would remount the link content and a click that started
    // on it (mousedown) would be lost when a parent re-renders before mouseup.
    const linkChildren = children ?? text

    const isExternal = href.includes('http')

    return (
        routerContext && !isExternal
        ? <button type="button" onClick={() => routerContext(href)} aria-roledescription="link" {...linkProps} {...props}>
            {linkChildren}
        </button>
        : <a href={href} target={target} {...linkProps} {...props}>
            {linkChildren}
        </a>
)}