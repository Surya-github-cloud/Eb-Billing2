import React from 'react';
import { User } from '../../types';
import { ICONS } from '../../data/icons';

interface HeaderProps {
    user: User;
    pageTitle: string;
}

const Header = ({ user, pageTitle }: HeaderProps) => {
    const getInitials = (name: string = '') => {
        const parts = name.split(' ');
        if (parts.length > 1 && parts[0] && parts[1]) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return name.substring(0,2).toUpperCase();
    }
    
    return (
        <header style={{
            padding: '10px 0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--light-bg-color)'
        }}>
            <div>
                <h2 style={{ fontWeight: '600', textTransform: 'capitalize' }}>{pageTitle}</h2>
                <p style={{ color: 'var(--grey-font-color)', fontSize: '14px' }}>{user.branch}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{position: 'relative', display: 'flex', alignItems: 'center'}}>
                    <span style={{position: 'absolute', left: '15px', color: 'var(--grey-font-color)'}}>{ICONS.search}</span>
                    <input type="search" placeholder="Search" style={{
                        width: '250px',
                        padding: '10px 10px 10px 45px',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--white-color)',
                        fontSize: '14px'
                    }}/>
                </div>
                <button style={{background: 'transparent', border: 'none', cursor: 'pointer', position: 'relative', color: 'var(--grey-font-color)'}}>
                    {ICONS.bell}
                    <span style={{position: 'absolute', top: '-2px', right: '0', width: '8px', height: '8px', background: 'var(--error-color)', borderRadius: '50%', border: '1.5px solid var(--white-color)'}}></span>
                </button>
                <button style={{background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)'}}>{ICONS.settings}</button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderLeft: '1px solid var(--border-color)', paddingLeft: '16px' }}>
                    <div style={{width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-color)', color: 'var(--white-color)', display: 'grid', placeItems: 'center', fontWeight: 600}}>
                       {getInitials(user.name)}
                    </div>
                    <div>
                        <p style={{ fontWeight: '600', fontSize: '14px' }}>{user.name}</p>
                        <p style={{ color: 'var(--grey-font-color)', fontSize: '12px' }}>{user.title}</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;