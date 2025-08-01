import React from 'react';
import { ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const PaymentHistoryPage = () => {
    const data = DUMMY_DATA.consumerPaymentHistoryPage;

    const getPillStyle = (status: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '500', textAlign: 'center', display: 'inline-flex', alignItems: 'center', gap: '6px' };
        if (status === 'Success') {
            return { ...baseStyle, background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' };
        }
        return { ...baseStyle, background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' };
    };

    const getMethodIcon = (method: string) => {
        const iconStyle: React.CSSProperties = { color: 'var(--grey-font-color)', marginRight: '8px' };
        switch(method) {
            case 'UPI': return <span style={iconStyle}>{ICONS.upi}</span>;
            case 'Net Banking': return <span style={iconStyle}>{ICONS.database}</span>;
            case 'Credit Card': return <span style={iconStyle}>{ICONS.creditCard}</span>;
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
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Payment History</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Track and manage your payment transactions</p>
                </div>
                <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {ICONS.export} Export History
                </button>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
                {data.stats.map(stat => (
                    <Card key={stat.title} title="">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                             <div style={{
                                width: '48px', height: '48px', borderRadius: '12px', 
                                background: 'var(--light-bg-color)', display: 'grid', placeItems: 'center',
                                color: 'var(--grey-font-color)'
                             }}>{ICONS[stat.icon]}</div>
                            <div>
                                <p style={{ fontSize: '14px', color: 'var(--grey-font-color)' }}>{stat.title}</p>
                                <h3 style={{ fontSize: '24px', fontWeight: 700, margin: '4px 0' }}>{stat.value}</h3>
                                <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{stat.subtitle}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', alignItems: 'stretch' }}>
                <Card title="Payment Methods">
                     <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={data.paymentMethods} dataKey="amount" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={5} stroke="none">
                                {data.paymentMethods.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                             <Legend
                                iconType="circle"
                                verticalAlign="bottom"
                                wrapperStyle={{ paddingTop: '20px' }}
                                formatter={(value, entry: any) => {
                                    const { amount, value: count } = entry.payload;
                                    return (
                                        <span style={{ color: 'var(--font-color)', marginLeft: '5px' }}>
                                            {value} ({count} payments) - <strong style={{color: 'var(--font-color)'}}>₹{amount.toLocaleString()}</strong>
                                        </span>
                                    );
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Monthly Payment Trends">
                     <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={data.monthlyTrends} margin={{ top: 20, right: 20, left: -20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} unit="₹" tickFormatter={(value) => `${value / 1000}k`} />
                            <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                            <Bar dataKey="value" fill="var(--primary-color)" barSize={30} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            
             <Card title="Payment Providers">
                <ResponsiveContainer width="100%" height={150}>
                    <BarChart data={data.providerDistribution} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                        <XAxis type="number" hide domain={[0, 'dataMax + 1']}/>
                        <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={100} tick={{ fill: 'var(--grey-font-color)' }} />
                        <Tooltip cursor={{fill: 'rgba(248, 249, 250, 0.5)'}} formatter={(value: number) => `${value} transaction(s)`}/>
                        <Bar dataKey="value" fill="#8884d8" barSize={15} radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </Card>

            {/* Payments Table */}
            <Card title="">
                 <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flexGrow: 1, display: 'flex', alignItems: 'center', minWidth: '300px' }}>
                        <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                        <input type="search" placeholder="Search payments..." style={{ width: '100%', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                    </div>
                     <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', minWidth: '200px' }}>
                        <option>All Methods</option>
                    </select>
                    <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', minWidth: '200px' }}>
                        <option>All Status</option>
                    </select>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
                        <thead>
                            <tr>
                                {['Payment ID', 'Bill ID', 'Date', 'Method', 'Provider', 'Amount', 'Fee', 'Status', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {data.payments.map(payment => (
                                <tr key={payment.id}>
                                    <td style={{...tdStyle, fontWeight: '600'}}>
                                        <span style={{
                                            display: 'inline-block',
                                            width: '24px', height: '24px', borderRadius: '50%',
                                            background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)',
                                            textAlign: 'center', lineHeight: '24px',
                                            marginRight: '10px'
                                        }}>{ICONS.check}</span>
                                        {payment.id}
                                    </td>
                                    <td style={tdStyle}>{payment.billId}</td>
                                    <td style={tdStyle}>{payment.date}</td>
                                    <td style={{...tdStyle, display: 'flex', alignItems: 'center'}}>
                                        {getMethodIcon(payment.method)} {payment.method}
                                    </td>
                                    <td style={tdStyle}>{payment.provider}</td>
                                    <td style={{...tdStyle, fontWeight: 600}}>{payment.amount}</td>
                                    <td style={tdStyle}>{payment.fee}</td>
                                    <td style={tdStyle}><span style={getPillStyle(payment.status)}>{payment.status}</span></td>
                                    <td style={tdStyle}>
                                        <div style={{ display: 'flex', gap: '15px', fontSize: '13px', fontWeight: 500 }}>
                                            <a href="#" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>View Receipt</a>
                                            <a href="#" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>Download</a>
                                        </div>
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

export default PaymentHistoryPage;
