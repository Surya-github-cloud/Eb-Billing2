import React from 'react';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const BillingManagementPage = () => {
    const data = DUMMY_DATA.billingManagementPage;

    const getPillStyle = (status: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '500', textAlign: 'center', display: 'inline-flex', alignItems: 'center', gap: '6px' };
        let colors: React.CSSProperties = {};
        switch (status) {
            case 'Paid': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            case 'Pending': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            case 'Overdue': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
            default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)' };
        }
        return { ...baseStyle, ...colors };
    };
    
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Paid': return ICONS.check;
            case 'Pending': return ICONS.clock;
            case 'Overdue': return ICONS.alert;
            default: return null;
        }
    };

    const thStyle: React.CSSProperties = { padding: '12px 15px', textAlign: 'left', fontWeight: '600', color: 'var(--grey-font-color)', background: 'var(--light-bg-color)', textTransform: 'uppercase', fontSize: '12px' };
    const tdStyle: React.CSSProperties = { padding: '15px', borderTop: '1px solid var(--border-color)', verticalAlign: 'middle' };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Bill Management</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Generate, manage, and track electricity bills</p>
                </div>
                <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {ICONS.plus} Generate Bill
                </button>
            </div>

            {/* Filters Card */}
            <Card title="Filters">
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flexGrow: 1, display: 'flex', alignItems: 'center', minWidth: '300px' }}>
                        <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                        <input type="search" placeholder="Search bills..." style={{ width: '100%', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                    </div>
                    <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', minWidth: '200px' }}>
                        <option>All Status</option>
                        <option>Paid</option>
                        <option>Pending</option>
                        <option>Overdue</option>
                    </select>
                </div>
            </Card>

            {/* Bills Table */}
            <Card title={`Bills (${data.bills.length})`}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
                        <thead>
                            <tr>
                                {['Bill ID', 'Customer', 'Meter', 'Period', 'Usage (kWh)', 'Amount', 'Due Date', 'Status', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {data.bills.map(bill => (
                                <tr key={bill.id}>
                                    <td style={{...tdStyle, fontWeight: '600', color: 'var(--primary-color)'}}>{bill.id}</td>
                                    <td style={tdStyle}>
                                        <div style={{fontWeight: 600}}>{bill.customerName}</div>
                                        <div style={{fontSize: '12px', color: 'var(--grey-font-color)'}}>{bill.customerCode}</div>
                                    </td>
                                    <td style={tdStyle}>{bill.meterId}</td>
                                    <td style={tdStyle}>{bill.period}</td>
                                    <td style={tdStyle}>{bill.usage}</td>
                                    <td style={{...tdStyle, fontWeight: 600}}>₹{bill.amount.toLocaleString()}</td>
                                    <td style={tdStyle}>{bill.dueDate}</td>
                                    <td style={tdStyle}><span style={getPillStyle(bill.status)}>{getStatusIcon(bill.status)} {bill.status}</span></td>
                                    <td style={tdStyle}>
                                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.more}</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default BillingManagementPage;