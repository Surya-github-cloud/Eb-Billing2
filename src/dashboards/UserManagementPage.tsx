import React from 'react';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const UserManagementPage = () => {
    const pageData = DUMMY_DATA.userManagementPage;
    
    // Helper function for Role Pill Styles
    const getRolePillStyle = (role: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '500', textAlign: 'center', display: 'inline-block' };
        let colors: React.CSSProperties = {};
        switch (role) {
            case 'Super Admin': colors = { background: '#F3E5F5', color: '#8E24AA' }; break;
            case 'Admin': colors = { background: '#E8EAF6', color: '#3F51B5' }; break;
            case 'Field Engineer': colors = { background: '#E0F7FA', color: '#0097A7' }; break;
            case 'Billing Staff': colors = { background: '#E8F5E9', color: '#2E7D32' }; break;
            case 'Consumer': colors = { background: '#F5F5F5', color: '#616161' }; break;
            default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--secondary-color)' };
        }
        return { ...baseStyle, ...colors };
    };

    // Helper function for Status Pill Styles
    const getStatusPillStyle = (status: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '500', textAlign: 'center', display: 'inline-block' };
        let colors: React.CSSProperties = {};
        switch (status) {
            case 'Active': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            case 'Inactive': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
        }
        return { ...baseStyle, ...colors };
    };

    const thStyle: React.CSSProperties = { padding: '12px 15px', textAlign: 'left', fontWeight: '600', color: 'var(--grey-font-color)', background: 'var(--light-bg-color)', textTransform: 'uppercase', fontSize: '12px' };
    const tdStyle: React.CSSProperties = { padding: '15px', borderTop: '1px solid var(--border-color)', verticalAlign: 'middle' };


    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>User Management</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Manage all system users and their roles</p>
                </div>
                <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {ICONS.plus} Add User
                </button>
            </div>
            
            <Card title="">
                 <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
                        <thead>
                            <tr>
                                {['User', 'Role', 'Branch', 'Status', 'Last Active', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {pageData.users.filter(u => u.role !== 'Super Admin').map(user => (
                                <tr key={user.id}>
                                    <td style={tdStyle}>
                                        <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                                            <div style={{width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-color)', color: 'var(--white-color)', display: 'grid', placeItems: 'center', fontWeight: 600}}>
                                               {user.avatarInitials}
                                            </div>
                                            <div>
                                                <div style={{fontWeight: 600}}>{user.name}</div>
                                                <div style={{fontSize: '12px', color: 'var(--grey-font-color)'}}>{user.email}</div>
                                                <div style={{fontSize: '12px', color: 'var(--grey-font-color)'}}>{user.phone}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={tdStyle}><span style={getRolePillStyle(user.role)}>{user.role}</span></td>
                                    <td style={tdStyle}>{user.branch}</td>
                                    <td style={tdStyle}><span style={getStatusPillStyle(user.status)}>{user.status}</span></td>
                                    <td style={tdStyle}>{user.lastActive}</td>
                                    <td style={tdStyle}>
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.view}</button>
                                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.edit}</button>
                                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--error-color)' }}>{ICONS.delete}</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
                {pageData.stats.map(stat => (
                     <div key={stat.title} style={{background: 'var(--white-color)', padding: '20px', borderRadius: '12px', boxShadow: 'var(--card-shadow)', display: 'flex', alignItems: 'center', gap: '20px'}}>
                        <div style={{backgroundColor: '#F8F9FA', color: 'var(--grey-font-color)', width: '48px', height: '48px', borderRadius: '10px', display: 'grid', placeItems: 'center', flexShrink: 0}}>
                            {ICONS[stat.icon]}
                        </div>
                        <div>
                            <p style={{color: 'var(--grey-font-color)', fontSize: '14px', textTransform: 'capitalize'}}>{stat.title}</p>
                            <h3 style={{fontSize: '28px', fontWeight: 600, margin: '4px 0'}}>{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserManagementPage;