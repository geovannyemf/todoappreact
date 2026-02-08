import { useState } from "react";
import type { MenuItem } from "../../types/menuItem";
import { SideMenuItem } from "./SideMenuItem";
import "./SideMenu.css";

interface SideMenuProps {
    items: MenuItem [];
}

export const SideMenu = ({items}: SideMenuProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(true);

    return (
        <aside className={`side-menu ${isMenuOpen ? "open" : "closed"}`}>
            <button
                className="menu-toggle-button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Alternar menu">
                    {isMenuOpen ? "✕" : "☰"}
            </button>
            {isMenuOpen && (
                <nav className="menu-content">
                    <h3>📚 Lecciones</h3>
                    <div className="menu-list">
                        {items.map((item: MenuItem) => (
                            <SideMenuItem
                                key={item.id}
                                item={item}
                                level={0}
                            />
                        ))}
                    </div>
                </nav>
            )}
        </aside>
        
    );

}