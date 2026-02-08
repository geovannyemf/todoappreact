import type { MenuItem } from "../types/menuItem";

export const menuItems: MenuItem[] = [
    {
        id: 'usState',
        label: 'useState',
        children: [
            {
                id: 'useStatetodo-1',
                label: 'useState basic ToDo',
                path: '/useState/todoApp'
            }
        ],
    },
    {
        id: 'usEffect',
        label: 'useEffect',
        children: [
            {
                id: 'useEffectBasic-1',
                label: 'useEffect basic',
                path: '/useEffect/basicUse'
            }
        ]
    }
];