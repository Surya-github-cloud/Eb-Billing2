import React from 'react';
import { ICONS } from '../../data/icons';
import { navLinks } from '../../data/navigation';
import { UserRole } from '../../types';

interface SidebarProps {
    userRole: UserRole;
    onLogout: () => void;
    activePage: string;
    setActivePage: (page: string) => void;
}

const Sidebar = ({ userRole, onLogout, activePage, setActivePage }: SidebarProps) => {
    return (
        <div style={{
            width: '260px',
            background: 'var(--white-color)',
            height: '100vh',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            borderRight: '1px solid var(--border-color)',
            position: 'fixed'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '30px', paddingLeft: '10px' }}>
                <div style={{width: '32px', height: '32px', background: '#F59E0B', borderRadius: '8px'}}></div>
                <h1 style={{ fontSize: '24px', fontWeight: '600' }}>NEABILLING</h1>
            </div>
            <nav style={{ flexGrow: 1 }}>
                <ul style={{ listStyle: 'none' }}>
                    {(navLinks[userRole] || []).map(link => (
                        <li key={link.name} onClick={() => setActivePage(link.name)} style={{
                            padding: '12px 15px',
                            margin: '8px 0',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            color: activePage === link.name ? 'var(--white-color)' : 'var(--grey-font-color)',
                            background: activePage === link.name ? 'var(--primary-color)' : 'transparent',
                            fontWeight: activePage === link.name ? '600' : '500',
                            transition: 'all 0.2s ease'
                        }}>
                           {ICONS[link.icon]}
                           <span>{link.name}</span>
                        </li>
                    ))}
                </ul>
            </nav>
            <button onClick={onLogout} style={{
                background: 'var(--primary-color)',
                color: 'var(--white-color)',
                border: 'none',
                padding: '15px',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontWeight: '600',
                width: '100%'
            }}>
                {ICONS.logout}
                <span>Logout</span>
            </button>
        </div>
    );
};

export default Sidebar;
