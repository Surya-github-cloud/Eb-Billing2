import React from 'react';
import { ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const PaymentManagementPage = () => {
    const data = DUMMY_DATA.paymentManagementPage;

    const ArrowUp = () => <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3.33331L3.33333 7.99998M8 3.33331L12.6667 7.99998M8 3.33331V12.6666" stroke="var(--success-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;

    const getPillStyle = (status: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '500', textAlign: 'center', display: 'inline-flex', alignItems: 'center', gap: '6px' };
        let colors: React.CSSProperties = {};
        switch (status) {
            case 'Completed': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            case 'Pending': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            case 'Failed': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
            default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)' };
        }
        return { ...baseStyle, ...colors };
    };
    
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Completed': return ICONS.check;
            case 'Pending': return ICONS.clock;
            case 'Failed': return ICONS.alert;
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
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Payment Management</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Track and manage customer payments</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
                {data.stats.map(stat => (
                    <Card key={stat.title} title="" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                             <div style={{color: 'var(--grey-font-color)'}}>{ICONS[stat.icon]}</div>
                             <p style={{ fontSize: '14px' }}>{stat.title}</p>
                             <h3 style={{ fontSize: '28px', fontWeight: 700 }}>{stat.value}</h3>
                             <p style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--success-color)' }}>
                                <ArrowUp/> {stat.change}
                            </p>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'stretch' }}>
                <Card title="Daily Collections">
                     <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={data.dailyCollections} margin={{ top: 20, right: 20, left: -20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} unit="K" tickFormatter={(value) => `${value / 1000}`} />
                            <Tooltip
                                cursor={{fill: 'rgba(248, 249, 250, 0.5)'}}
                                formatter={(value: number) => `₹${value.toLocaleString()}`}
                            />
                            <Bar dataKey="value" fill="var(--primary-color)" barSize={30} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Payment Methods">
                     <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={data.paymentMethods} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={5} stroke="none">
                                {data.paymentMethods.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                            <Legend iconType="square" iconSize={10} verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px' }}
                                formatter={(value, entry: any) => (
                                    <span style={{ color: 'var(--grey-font-color)', marginLeft: '5px' }}>
                                        {value} ({entry.payload.value}%)
                                    </span>
                                )}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
            </div>

             {/* Filters Card */}
            <Card title="Filters">
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flexGrow: 1, display: 'flex', alignItems: 'center', minWidth: '300px' }}>
                        <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                        <input type="search" placeholder="Search payments..." style={{ width: '100%', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                    </div>
                    <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', minWidth: '200px' }}>
                        <option>All Status</option>
                    </select>
                     <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', minWidth: '200px' }}>
                        <option>All Methods</option>
                    </select>
                </div>
            </Card>

            {/* Payments Table */}
            <Card title={`Payments (${data.payments.length})`}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
                        <thead>
                            <tr>
                                {['Payment ID', 'Bill ID', 'Customer', 'Amount', 'Method', 'Date', 'Status', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {data.payments.map(payment => (
                                <tr key={payment.id}>
                                    <td style={{...tdStyle, fontWeight: '600', color: 'var(--primary-color)'}}>{payment.id}</td>
                                    <td style={tdStyle}>{payment.billId}</td>
                                    <td style={{...tdStyle, fontWeight: '600'}}>{payment.customer}</td>
                                    <td style={{...tdStyle, fontWeight: '600'}}>₹{payment.amount.toLocaleString()}</td>
                                    <td style={tdStyle}>{payment.method}</td>
                                    <td style={tdStyle}>{payment.date}</td>
                                    <td style={tdStyle}><span style={getPillStyle(payment.status)}>{getStatusIcon(payment.status)} {payment.status}</span></td>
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

export default PaymentManagementPage;