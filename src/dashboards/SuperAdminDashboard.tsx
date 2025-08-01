import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const SuperAdminDashboard = () => {
    const data = DUMMY_DATA.superAdminDashboard;
    const paymentAnalysisData = data.paymentAnalysis;

    const ArrowUp = () => <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3.33331L3.33333 7.99998M8 3.33331L12.6667 7.99998M8 3.33331V12.6666" stroke="#198754" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    const ArrowDown = () => <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 12.6667L12.6667 8.00002M8 12.6667L3.33333 8.00002M8 12.6667V3.33335" stroke="#DC3545" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;

    return (
        <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                    <h1 style={{fontWeight: 600, fontSize: '28px'}}>Admin Dashboard</h1>
                    <p style={{color: 'var(--grey-font-color)'}}>Manage users, meters, and system operations</p>
                </div>
                <div style={{display: 'flex', gap: '12px'}}>
                    <button style={{background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px'}}>+ Add User</button>
                    <button style={{background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px'}}>+ Add Meter</button>
                </div>
            </div>

            {/* Stats Cards */}
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px'}}>
                {data.stats.map(stat => (
                    <div key={stat.title} style={{background: 'var(--white-color)', padding: '20px', borderRadius: '12px', boxShadow: 'var(--card-shadow)', display: 'flex', alignItems: 'center', gap: '20px'}}>
                        <div style={{backgroundColor: stat.color, color: stat.iconColor, width: '48px', height: '48px', borderRadius: '10px', display: 'grid', placeItems: 'center', flexShrink: 0}}>
                            {ICONS[stat.icon]}
                        </div>
                        <div>
                            <p style={{color: 'var(--grey-font-color)', fontSize: '14px', textTransform: 'uppercase', fontWeight: 500}}>{stat.title}</p>
                            <h3 style={{fontSize: '24px', fontWeight: 600, margin: '4px 0'}}>{stat.value}</h3>
                             <p style={{fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', color: stat.changeUp === null ? 'var(--grey-font-color)' : stat.changeUp ? 'var(--success-color)' : 'var(--error-color)'}}>
                               {stat.changeUp !== null && (stat.changeUp ? <ArrowUp/> : <ArrowDown/>)}
                               {stat.change}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'stretch'}}>
                <Card title="This month" extra={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--grey-font-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>}>
                    <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                        <div>
                            <h2 style={{fontSize: '36px', fontWeight: 700}}>Rs. 200,000</h2>
                            <p style={{color: 'var(--grey-font-color)', fontSize: '14px'}}>Total Payments</p>
                            <div style={{display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px'}}>
                                <span style={{width: '8px', height: '8px', backgroundColor: 'var(--success-color)', borderRadius: '50%'}}></span>
                                <span style={{color: 'var(--success-color)', fontSize: '14px', fontWeight: 500}}>On track at this area</span>
                            </div>
                        </div>
                         <div style={{height: '180px', marginLeft: '-20px'}}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data.monthlyTrend} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                     <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--grey-font-color)', fontSize: 12}} />
                                    <YAxis hide={true} domain={['dataMin - 10000', 'dataMax + 10000']} />
                                    <Tooltip
                                        formatter={(value) => `Rs. ${typeof value === 'number' ? value.toLocaleString() : value}`}
                                        contentStyle={{borderRadius: '8px', boxShadow: 'var(--card-shadow)', border: 'none'}}
                                    />
                                    <Line type="monotone" dataKey="value" stroke="var(--primary-color)" strokeWidth={3} dot={{ r: 5, fill: 'var(--primary-color)' }} activeDot={{ r: 7 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </Card>

                <Card title="Payment Analysis" extra={<span style={{fontSize: '14px', color: 'var(--grey-font-color)'}}>Monthly</span>}>
                    <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px'}}>
                        <ResponsiveContainer width="100%" height={180}>
                            <PieChart>
                                <Pie
                                    data={paymentAnalysisData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {paymentAnalysisData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value, name) => [`${value}%`, name]} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div style={{display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', width: '100%'}}>
                            {paymentAnalysisData.map(entry => (
                                <div key={entry.name} style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                    <span style={{width: '10px', height: '10px', backgroundColor: entry.color, borderRadius: '50%'}}></span>
                                    <span style={{fontSize: '14px', color: 'var(--grey-font-color)'}}>{entry.name}</span>
                                    <span style={{fontSize: '14px', fontWeight: 600}}>{entry.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default SuperAdminDashboard;
