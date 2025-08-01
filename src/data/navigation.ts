import { NavLink, UserRole } from "../types";

export const navLinks: Record<UserRole, NavLink[]> = {
    'Super Admin': [
        { name: 'Overview', icon: 'dashboard' },
        { name: 'User Management', icon: 'users' },
        { name: 'Device Management', icon: 'meter' },
        { name: 'System Settings', icon: 'settings' },
        { name: 'Audit Logs', icon: 'activity' },
        { name: 'System Reports', icon: 'reports' },
        { name: 'Security', icon: 'security' },
        { name: 'Database', icon: 'database' },
    ],
    'Admin': [
        { name: 'Overview', icon: 'dashboard' },
        { name: 'User Management', icon: 'users' },
        { name: 'Meter Management', icon: 'meter' },
        { name: 'System Reports', icon: 'reports' },
        { name: 'Security', icon: 'security' },
        { name: 'Settings', icon: 'settings' },
    ],
    'Billing': [
        { name: 'Overview', icon: 'dashboard' },
        { name: 'Billing Management', icon: 'reports' },
        { name: 'Tariff Management', icon: 'dollar' },
        { name: 'Payments', icon: 'payments' },
        { name: 'Revenue Reports', icon: 'activity' },
        { name: 'Settings', icon: 'settings' },
    ],
    'Field Engineer': [
        { name: 'Overview', icon: 'dashboard' },
        { name: 'Work Orders', icon: 'workOrders' },
        { name: 'Device Management', icon: 'meter' },
        { name: 'Field Reports', icon: 'reports' },
        { name: 'Schedule', icon: 'schedule' },
        { name: 'Locations', icon: 'locations' },
    ],
    'Consumer': [
        { name: 'Dashboard', icon: 'dashboard' },
        { name: 'Usage Analytics', icon: 'usage' },
        { name: 'Bills', icon: 'reports' },
        { name: 'Payments', icon: 'payments' },
        { name: 'Support', icon: 'users' },
        { name: 'Settings', icon: 'settings' }
    ]
};