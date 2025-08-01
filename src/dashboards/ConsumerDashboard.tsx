import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const ConsumerDashboard = () => {
    const data = DUMMY_DATA.consumerDashboard;
    const paymentAnalysisData = data.paymentAnalysis;

    return (
        <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
            <div>
                <h1 style={{fontWeight: 600, fontSize: '28px'}}>Main Dashboard</h1>
                <p style={{color: 'var(--grey-font-color)'}}>Lalitpur Branch</p>
            </div>

            {/* Stats Cards */}
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px'}}>
                {data.stats.map(stat => (
                    <div key={stat.title} style={{
                        background: 'var(--white-color)', 
                        padding: '20px', 
                        borderRadius: '12px', 
                        boxShadow: 'var(--card-shadow)', 
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <p style={{color: 'var(--grey-font-color)', fontSize: '16px', fontWeight: 500, marginBottom: '8px'}}>{stat.title}</p>
                            <h3 style={{fontSize: '32px', fontWeight: 600}}>{stat.value}</h3>
                        </div>
                        <div style={{
                            backgroundColor: stat.color, 
                            color: stat.iconColor, 
                            width: '48px', height: '48px', 
                            borderRadius: '12px', 
                            display: 'grid', 
                            placeItems: 'center',
                            flexShrink: 0,
                        }}>
                            {ICONS[stat.icon]}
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
                                    <YAxis hide={true} domain={['dataMin - 20000', 'dataMax + 10000']} />
                                    <Tooltip
                                        formatter={(value, name) => [`Rs. ${typeof value === 'number' ? value.toLocaleString() : value}`, name]}
                                        contentStyle={{borderRadius: '8px', boxShadow: 'var(--card-shadow)', border: 'none'}}
                                    />
                                    <Line type="monotone" name="Payments" dataKey="payments" stroke="var(--primary-color)" strokeWidth={3} dot={{ r: 5, fill: 'var(--primary-color)' }} activeDot={{ r: 7 }} />
                                    <Line type="monotone" name="Usage" dataKey="usage" stroke="var(--success-color)" strokeWidth={2} dot={false} />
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
                             {paymentAnalysisData.slice(0, 2).map(entry => (
                                <div key={entry.name} style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                    <span style={{width: '10px', height: '10px', backgroundColor: entry.color, borderRadius: '50%'}}></span>
                                    <span style={{fontSize: '14px', color: 'var(--font-color)'}}>{entry.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ConsumerDashboard;
