import React from 'react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const UsageAnalyticsPage = () => {
    const data = DUMMY_DATA.consumerUsageAnalyticsPage;

    const Arrow = ({ up }: { up: boolean }) => (
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d={up ? "M8 3.33331L3.33333 7.99998M8 3.33331L12.6667 7.99998M8 3.33331V12.6666" : "M8 12.6667L12.6667 8.00002M8 12.6667L3.33333 8.00002M8 12.6667V3.33335"} 
                  stroke={up ? 'var(--success-color)' : 'var(--error-color)'} 
                  strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Usage Analytics</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Detailed analysis of your electricity consumption</p>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                     <select style={{ padding: '10px 15px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', fontWeight: '500' }}>
                        <option>This Month</option>
                        <option>Last 3 Months</option>
                        <option>This Year</option>
                    </select>
                    <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {ICONS.export} Export Report
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
                {data.stats.map(stat => (
                    <Card key={stat.title} title="">
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                            <div>
                                <p style={{ fontSize: '14px', color: 'var(--grey-font-color)' }}>{stat.title}</p>
                                <h3 style={{ fontSize: '28px', fontWeight: 700, margin: '4px 0' }}>{stat.value}</h3>
                                <p style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', color: stat.changeUp === null ? 'var(--grey-font-color)' : stat.changeUp ? 'var(--success-color)' : 'var(--error-color)' }}>
                                   {stat.changeUp !== null && <Arrow up={stat.changeUp} />}
                                   {stat.change}
                                </p>
                            </div>
                            <div style={{ color: 'var(--grey-font-color)'}}>{ICONS[stat.icon]}</div>
                        </div>
                    </Card>
                ))}
            </div>

            <Card title="Monthly Usage Trends">
                <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={data.monthlyUsageTrends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                         <defs>
                            <linearGradient id="usageGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: 'var(--grey-font-color)' }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(value: number) => `${value} kWh`} />
                        <Area type="monotone" dataKey="usage" name="Your Usage" stroke="#8884d8" fillOpacity={1} fill="url(#usageGradient)" />
                        <Line dataKey="baseline" name="Avg. Baseline" strokeDasharray="5 5" stroke="#cccccc" dot={false} />
                    </AreaChart>
                </ResponsiveContainer>
            </Card>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
                 <Card title="Daily Usage (Current Month)">
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={data.dailyUsage} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="day" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} unit="kWh" />
                            <Tooltip formatter={(value: number) => `${value.toFixed(1)} kWh`} />
                            <Bar dataKey="usage" fill="#198754" barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Appliance Usage Breakdown">
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={data.applianceBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} stroke="none">
                                {data.applianceBreakdown.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                             <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" 
                                formatter={(value, entry: any) => (
                                    <span style={{ color: 'var(--grey-font-color)' }}>{value}: <strong style={{color: 'var(--font-color)'}}>{entry.payload.value}%</strong></span>
                                )}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="24-Hour Usage Pattern">
                    <ResponsiveContainer width="100%" height={250}>
                         <LineChart data={data.hourlyPattern} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="hour" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} interval={3} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip formatter={(value: number) => `${value.toFixed(2)} kWh`} />
                            <Line type="monotone" dataKey="usage" stroke="#6F42C1" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Peak vs Off-Peak Comparison">
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={data.peakComparison} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)', fontSize: 10 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip formatter={(value: number) => `${value} kWh`} />
                            <Bar dataKey="usage" fill="#F59E0B" barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            
            <Card title="Energy Efficiency Score Trend">
                <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={data.efficiencyTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)' }} axisLine={false} tickLine={false} />
                        <YAxis domain={[60, 100]} tick={{ fill: 'var(--grey-font-color)' }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(value: number) => `${value}%`} />
                        <Line type="monotone" dataKey="score" name="Efficiency Score" stroke="#009688" strokeWidth={3} />
                    </LineChart>
                </ResponsiveContainer>
            </Card>

            <Card title="Personalized Energy Saving Tips">
                 <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                    {data.savingTips.map(tip => (
                        <div key={tip.title} style={{ background: tip.color, borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '600', fontSize: '16px' }}>
                                {ICONS[tip.icon]}
                                <h4>{tip.title}</h4>
                            </div>
                            <p style={{ fontSize: '14px', color: 'var(--grey-font-color)', flexGrow: 1 }}>{tip.description}</p>
                            <p style={{ fontSize: '13px', fontWeight: '500' }}>Potential savings: <span style={{fontWeight: 600, color: 'var(--success-color)'}}>{tip.potential}</span></p>
                        </div>
                    ))}
                </div>
            </Card>

        </div>
    );
};

export default UsageAnalyticsPage;