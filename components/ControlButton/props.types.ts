import {ElementType, ReactNode, FocusEvent} from "react";

type Props = {
    icon: ElementType | ReactNode;
    offIcon?: ElementType | ReactNode;
    activeLabel: string;
    inactiveLabel?: string;
    isOff?: boolean;
    hideOnMobile?: boolean;
    variant?: string;
    action?: () => void;
    onFocusAction?: (event: FocusEvent<HTMLButtonElement>) => void;
}

export default Props;