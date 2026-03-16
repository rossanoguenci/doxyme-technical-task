'use client'

import style from "./style.module.css";
import {
    Video, VideoOff,
    Mic, MicOff,
    Blocks,
    Captions, CaptionsOff,
    EllipsisVertical as Menu,
    Phone,
    Settings,
    Image as BackgroundIcon,
    LifeBuoy
} from "lucide-react";

import ControlButton from "@/components/ControlButton";
import React, {useState, useRef, useEffect} from "react";
import {AnimatePresence, motion} from "motion/react";

export default function Component() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsMenuOpen(false);
        };

        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        if (isMenuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
            window.addEventListener("keydown", handleKeyDown); // Add Escape listener
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMenuOpen]);

    const handleMenuItemKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsMenuOpen(false);
        }
    };

    const menuItems = [
        {icon: <Settings size={18}/>, label: "Settings"},
        {icon: <BackgroundIcon size={18}/>, label: "Background Effects"},
        {icon: <LifeBuoy size={18}/>, label: "Troubleshooting"},
    ];

    return (
        <div className={style.container}>
            <ControlButton
                icon={Video}
                offIcon={VideoOff}
                activeLabel="Camera is on. Click to switch off"
                inactiveLabel="Camera is off. Click to switch on"
                onFocusAction={() => setIsMenuOpen(false)}
            />
            <ControlButton
                icon={Mic}
                offIcon={MicOff}
                activeLabel="Mic is on"
                inactiveLabel="Mic is off"
                onFocusAction={() => setIsMenuOpen(false)}
            />
            <ControlButton icon={Blocks} activeLabel="Apps"
                           onFocusAction={() => setIsMenuOpen(false)}
            />
            <ControlButton icon={Captions} offIcon={CaptionsOff} activeLabel="Captions" isOff={true} hideOnMobile
                           onFocusAction={() => setIsMenuOpen(false)}
            />

            <div className={style.menuWrapper} ref={menuRef}>
                <ControlButton
                    icon={Menu}
                    activeLabel="More"
                    action={() => setIsMenuOpen(!isMenuOpen)}
                />
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            className={style.contextMenu}
                            role="menu"
                            initial={{opacity: 0, y: 10, scale: 0.95}}
                            animate={{opacity: 1, y: 0, scale: 1}}
                            exit={{opacity: 0, y: 10, scale: 0.95}}
                            transition={{duration: 0.15}}
                        >
                            <ul className={style.menuList}>
                                {menuItems.map((item, index) => (
                                    <li key={index} className={style.menuItem}
                                        role="menuitem"
                                        tabIndex={0}
                                        onKeyDown={handleMenuItemKeyDown}
                                        onClick={() => setIsMenuOpen(false)}>
                                        {item.icon}
                                        <span>{item.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <ControlButton icon={<Phone size={20} style={{transform: 'rotate(135deg)', fill: 'white'}}/>}
                           activeLabel="Hang up" variant="hang_up"
                           onFocusAction={() => setIsMenuOpen(false)}
            />
        </div>
    );
};