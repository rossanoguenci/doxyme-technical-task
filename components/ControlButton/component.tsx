'use client'

import React, {ElementType, useState} from "react";
import Props from './props.types';
import style from "./style.module.css";

export default function Component(props: Props) {
    const [isOn, setIsOn] = useState(props.isOff ? !props.isOff : true);

    const handleClick = () => {
        setIsOn(!isOn);
        if (props.action) props.action();
    };

    const currentIconData = (props.offIcon && !isOn) ? props.offIcon : props.icon;
    const label = isOn ? props.activeLabel : (props.inactiveLabel ?? props.activeLabel);
    const variantClass = props.variant ? style[props.variant] : '';
    const responsiveClass = props.hideOnMobile ? style.hide_on_mobile : '';

    const renderIcon = () => {
        if (React.isValidElement(currentIconData)) {
            return React.cloneElement(currentIconData as React.ReactElement<React.HTMLAttributes<HTMLElement>>, {
                'aria-hidden': true
            });
        }

        const IconComponent = currentIconData as ElementType;
        // Icon is decorative here because the button has an aria-label
        return <IconComponent aria-hidden="true" size={24}/>;
    };

    return (
        <button
            className={`${style.button} ${variantClass} ${responsiveClass}`}
            onClick={handleClick}
            onFocus={props.onFocusAction}
            title={label}
            aria-label={label}
            aria-pressed={props.offIcon ? isOn : undefined}
            type="button"
        >
            {renderIcon()}
        </button>
    );
}