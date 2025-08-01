import React from 'react';
import { ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const BillsAndPaymentsPage = () => {
    const data = DUMMY_DATA.consumerBillsPage;

    const getStatusIcon = (status: string) => {
        const baseStyle: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', borderRadius: '50%', marginRight: '10px'};
        let specificStyle: React.CSSProperties = {};
        let icon;
        switch(status) {
            case 'Paid': 
                specificStyle = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)'}; 
                icon = ICONS.check; 
                break;
            default: return null;
        }
        return <span style={{...baseStyle, ...specificStyle}}>{icon}</span>;
    };
    
    const thStyle: React.CSSProperties = { padding: '12px 15px', textAlign: 'left', fontWeight: '600', color: 'var(--grey-font-color)', background: 'var(--light-bg-color)', textTransform: 'uppercase', fontSize: '12px' };
    const tdStyle: React.CSSProperties = { padding: '15px', borderTop: '1px solid var(--border-color)', verticalAlign: 'middle' };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Bills & Payments</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>View and manage your electricity bills</p>
                </div>
                <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {ICONS.download} Download All
                </button>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
                {data.stats.map(stat => (
                    <Card key={stat.title} title="">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                             <div style={{color: 'var(--grey-font-color)'}}>{ICONS[stat.icon]}</div>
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
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'stretch' }}>
                <Card title="Monthly Bill Trends">
                     <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={data.monthlyBillTrends} margin={{ top: 20, right: 20, left: -20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="month" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} unit="₹" tickFormatter={(value) => `${value / 1000}k`} />
                            <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                             <Legend verticalAlign="top" height={36}/>
                            <Line type="monotone" name="Bill Amount" dataKey="amount" stroke="var(--primary-color)" strokeWidth={2} />
                            <Line type="monotone" name="Amount Paid" dataKey="paid" stroke="var(--success-color)" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Payment Methods">
                     <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={data.paymentMethods} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={5} stroke="none">
                                {data.paymentMethods.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                             <Legend iconType="circle"
                                formatter={(value, entry: any) => (
                                    <span style={{ color: 'var(--grey-font-color)', marginLeft: '5px' }}>
                                        {value}: <strong style={{color: 'var(--font-color)'}}>{entry.payload.value}%</strong>
                                    </span>
                                )}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            
            {/* Bills Table */}
            <Card title="">
                 <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flexGrow: 1, display: 'flex', alignItems: 'center', minWidth: '300px' }}>
                        <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                        <input type="search" placeholder="Search bills..." style={{ width: '100%', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                    </div>
                    <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', minWidth: '200px' }}>
                        <option>All Status</option>
                        <option>Paid</option>
                        <option>Due</option>
                    </select>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
                        <thead>
                            <tr>
                                {['Bill ID', 'Period', 'Bill Date', 'Due Date', 'Units', 'Amount', 'Status', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {data.bills.map(bill => (
                                <tr key={bill.id}>
                                    <td style={{...tdStyle, fontWeight: '600'}}>
                                         {getStatusIcon(bill.status)}
                                         {bill.id}
                                    </td>
                                    <td style={tdStyle}>{bill.period}</td>
                                    <td style={tdStyle}>{bill.billDate}</td>
                                    <td style={tdStyle}>{bill.dueDate}</td>
                                    <td style={tdStyle}>{bill.units}</td>
                                    <td style={{...tdStyle, fontWeight: '600'}}>{bill.amount}</td>
                                    <td style={tdStyle}>
                                        <span style={{
                                            background: 'rgba(25, 135, 84, 0.1)', 
                                            color: 'var(--success-color)',
                                            padding: '4px 12px',
                                            borderRadius: '12px',
                                            fontSize: '12px',
                                            fontWeight: 500
                                        }}>{bill.status}</span>
                                    </td>
                                    <td style={tdStyle}>
                                        <div style={{ display: 'flex', gap: '10px', fontSize: '13px', fontWeight: 500 }}>
                                            <a href="#" style={{ color: 'var(--primary-color)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>{ICONS.view} View</a>
                                            <a href="#" style={{ color: 'var(--primary-color)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>{ICONS.download} Download</a>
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

export default BillsAndPaymentsPage;
