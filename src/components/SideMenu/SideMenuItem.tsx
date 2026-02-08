import { useState } from "react";
import type { MenuItem } from "../../types/menuItem";

interface SideMenuItemProps {
    item: MenuItem;
    level: number;
}

export const SideMenuItem = ({ item, level }: SideMenuItemProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasChildren = item.children && item.children.length > 0;

    return (
        <div className="menu-item" style={{ paddingLeft: `${level * 20}px` }}>
            <div className="menu-item-header">
                {hasChildren ? (
                    <button
                        className="menu-toggle"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={`Alternar ${item.label}`}
                    >
                        {isOpen ? "▼" : "▶"}
                    </button>
                ) : (
                    <span className="menu-spacer">•</span>
                )}

                {item.path ? (
                    <a href={item.path} className="menu-link">
                        {item.label}
                    </a>
                ) : (
                    <span className="menu-label">{item.label}</span>
                )}
            </div>

            {hasChildren && isOpen && (
                <div className="menu-children">
                    {item.children!.map((child: MenuItem) => (
                        <SideMenuItem
                            key={child.id}
                            item={child}
                            level={level + 1}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}