import React from 'react';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const TariffManagementPage = () => {
    const data = DUMMY_DATA.tariffManagementPage;

    const ArrowUp = () => <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3.33331L3.33333 7.99998M8 3.33331L12.6667 7.99998M8 3.33331V12.6666" stroke="var(--success-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;

    const getCategoryPillStyle = (category: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '5px 12px', borderRadius: '14px', fontSize: '12px', fontWeight: '500', textAlign: 'center', display: 'inline-block' };
        let colors: React.CSSProperties = {};
        switch (category) {
            case 'Domestic': colors = { background: 'rgba(13, 110, 253, 0.1)', color: 'var(--primary-color)' }; break;
            case 'Commercial': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            case 'Industrial': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)' };
        }
        return { ...baseStyle, ...colors };
    };

    const getStatusPillStyle = (status: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '5px 12px', borderRadius: '14px', fontSize: '12px', fontWeight: '500' };
        let colors: React.CSSProperties = {};
        if (status === 'Active') {
            colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' };
        } else {
            colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' };
        }
        return { ...baseStyle, ...colors };
    };

    const RevenueDistributionBar = ({ name, value, amount, color }: { name: string, value: number, amount: string, color: string }) => (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '14px' }}>
                <span style={{color: 'var(--grey-font-color)'}}>{name} ({value}%)</span>
                <span style={{ fontWeight: '600' }}>{amount}</span>
            </div>
            <div style={{ height: '8px', background: 'var(--light-bg-color)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: '4px' }}></div>
            </div>
        </div>
    );
    
    const thStyle: React.CSSProperties = { padding: '12px 15px', textAlign: 'left', fontWeight: '600', color: 'var(--grey-font-color)', background: 'var(--light-bg-color)', textTransform: 'uppercase', fontSize: '12px', borderBottom: '1px solid var(--border-color)' };
    const tdStyle: React.CSSProperties = { padding: '15px', borderBottom: '1px solid var(--border-color)', verticalAlign: 'middle', fontSize: '14px' };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Tariff Management</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Manage electricity tariff rates and pricing structure</p>
                </div>
                <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {ICONS.plus} Add New Tariff
                </button>
            </div>
            
            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                {data.stats.map(stat => (
                    <div key={stat.title} style={{ background: stat.bgColor, padding: '20px', borderRadius: '12px' }}>
                        <div style={{ color: stat.iconColor, marginBottom: '15px' }}>{ICONS[stat.icon]}</div>
                        <h3 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--font-color)' }}>{stat.value}</h3>
                        <p style={{ color: 'var(--font-color)', fontSize: '14px', marginBottom: '4px' }}>{stat.title}</p>
                        {stat.subtitle ? 
                            <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{stat.subtitle}</p> :
                            <p style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--success-color)' }}>
                               <ArrowUp/> {stat.change}
                            </p>
                        }
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <Card title="Tariff Category Usage & Revenue">
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={data.categoryUsage} margin={{ top: 20, right: 20, left: -20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)', fontSize: 10 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{fill: 'rgba(248, 249, 250, 0.5)'}} />
                            <Bar dataKey="value" fill="#8A2BE2" barSize={30} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Monthly Tariff Rate Trends">
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={data.rateTrends} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} unit="₹" />
                            <Tooltip formatter={(value: number) => `₹${value.toFixed(2)}`} />
                            <Legend verticalAlign="top" height={36} />
                            <Line type="monotone" name="Domestic" dataKey="domestic" stroke="#0D6EFD" strokeWidth={2} />
                            <Line type="monotone" name="Commercial" dataKey="commercial" stroke="#198754" strokeWidth={2} />
                            <Line type="monotone" name="Industrial" dataKey="industrial" stroke="#F59E0B" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            
            {/* Current Tariff Structure Table */}
            <Card title="Current Tariff Structure" extra={<span style={{fontSize: '14px', fontWeight: 500}}>{data.currentTariff.totalActive} Active Tariffs</span>}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
                        <thead>
                            <tr>
                                {['Category', 'Usage Range (kWh)', 'Rate (₹/kWh)', 'Fixed Charge (₹)', 'Status', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {data.currentTariff.structure.map((tariff, index) => (
                                <tr key={index}>
                                    <td style={tdStyle}><span style={getCategoryPillStyle(tariff.category)}>{tariff.category}</span></td>
                                    <td style={tdStyle}>{tariff.usage}</td>
                                    <td style={{...tdStyle, fontWeight: '600'}}>₹{tariff.rate.toFixed(1)}</td>
                                    <td style={tdStyle}>₹{tariff.fixedCharge}</td>
                                    <td style={tdStyle}><span style={getStatusPillStyle(tariff.status)}>{tariff.status}</span></td>
                                    <td style={tdStyle}>
                                        <div style={{ display: 'flex', gap: '10px' }}>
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

            {/* Bottom Cards Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: '24px' }}>
                <Card title="Revenue Distribution">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', justifyContent: 'center', height: '100%' }}>
                        {data.revenueDistribution.map(item => <RevenueDistributionBar key={item.name} {...item} />)}
                    </div>
                </Card>
                <Card title="Rate Comparison">
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', justifyContent: 'space-around', height: '100%' }}>
                        {Object.entries(data.rateComparison).map(([key, value]) => (
                            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                                <span style={{ color: 'var(--grey-font-color)', textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                <span style={{ fontWeight: 600 }}>{value}</span>
                            </div>
                        ))}
                    </div>
                </Card>
                <Card title="Monthly Changes">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', justifyContent: 'space-around', height: '100%' }}>
                        {Object.entries(data.monthlyChanges).map(([key, value]) => (
                             <div key={key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                                <span style={{ color: 'var(--grey-font-color)', textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                <span style={{ fontWeight: 600, color: key === 'revenueImpact' ? 'var(--success-color)' : 'var(--font-color)' }}>{value}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default TariffManagementPage;