import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const LocationManagementPage = () => {
    const data = DUMMY_DATA.locationManagementPage;

    const getPillStyle = (value: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '5px 12px', borderRadius: '14px', fontSize: '12px', fontWeight: '600', textAlign: 'center', display: 'inline-block' };
        let colors: React.CSSProperties = {};
        switch (value) {
            case 'Online': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            case 'Offline': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
            case 'Warning': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)' };
        }
        return { ...baseStyle, ...colors };
    };

    const getTypeIcon = (type: string) => {
        const baseStyle: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '8px', marginRight: '10px' };
        let specificStyle: React.CSSProperties = {};
        let icon;
        switch(type) {
            case 'Residential': specificStyle = { background: 'rgba(13, 110, 253, 0.1)', color: 'var(--primary-color)'}; icon = ICONS.home; break;
            case 'Commercial': specificStyle = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)'}; icon = ICONS.building; break;
            case 'Industrial': specificStyle = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)'}; icon = ICONS.factory; break;
            default: return null;
        }
        return <span style={{...baseStyle, ...specificStyle}}>{icon}</span>;
    };
    
    const LoadUtilizationBar = ({ value, text }: { value: number, text: string }) => {
        const color = value > 85 ? 'var(--error-color)' : value > 70 ? 'var(--warning-color)' : 'var(--success-color)';
        return (
            <div style={{display: 'flex', flexDirection: 'column', gap: '4px'}}>
                 <div style={{width: '100%', height: '8px', background: 'var(--light-bg-color)', borderRadius: '4px', overflow: 'hidden'}}>
                    <div style={{width: `${value}%`, height: '100%', background: color, borderRadius: '4px'}}></div>
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '12px'}}>
                    <span style={{color: 'var(--grey-font-color)'}}>{text}</span>
                    <span style={{fontWeight: 600, color}}>{value}%</span>
                </div>
            </div>
        );
    };
    
    const thStyle: React.CSSProperties = { padding: '12px 15px', textAlign: 'left', fontWeight: '600', color: 'var(--grey-font-color)', background: 'var(--white-color)', textTransform: 'uppercase', fontSize: '12px', borderBottom: '1px solid var(--border-color)' };
    const tdStyle: React.CSSProperties = { padding: '15px', borderBottom: '1px solid var(--border-color)', verticalAlign: 'top', fontSize: '14px' };
    
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Location Management</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Manage service locations and geographical coverage</p>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <select style={{ padding: '10px 15px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', fontWeight: '500' }}>
                        <option>All Zones</option>
                    </select>
                    <select style={{ padding: '10px 15px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', fontWeight: '500' }}>
                        <option>List View</option>
                    </select>
                    <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {ICONS.plus} Add Location
                    </button>
                </div>
            </div>
            
            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
                {data.stats.map(stat => (
                    <div key={stat.title} style={{ background: stat.bgColor, padding: '20px', borderRadius: '12px' }}>
                        <div style={{ color: stat.iconColor, marginBottom: '15px' }}>{ICONS[stat.icon]}</div>
                        <h3 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--font-color)' }}>{stat.value}</h3>
                        <p style={{ color: 'var(--font-color)', fontSize: '14px', marginBottom: '4px' }}>{stat.title}</p>
                        <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{stat.subtitle}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '24px' }}>
                <Card title="Zone Distribution" extra={ICONS.analytics}>
                     <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={data.zoneDistribution} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{borderRadius: '8px', boxShadow: 'var(--card-shadow)', border: 'none'}} />
                            <Bar dataKey="value" fill="#8884d8" barSize={30} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Location Types" extra={ICONS.locations}>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={data.locationTypes} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={5} stroke="none">
                                {data.locationTypes.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                            <Legend iconType="circle"
                                formatter={(value, entry: any) => (
                                    <span style={{ color: 'var(--grey-font-color)', marginLeft: '5px' }}>
                                        {value} ({entry.payload.value}%)
                                    </span>
                                )}/>
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            {/* Service Locations Table */}
            <Card title="Service Locations" extra={
                 <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                        <input type="search" placeholder="Search locations..." style={{ width: '250px', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                    </div>
                    <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }}>
                        <option>All Types</option>
                    </select>
                     <button style={{ background: 'var(--success-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                        {ICONS.routeOptimization}
                        <span>Route Planner</span>
                    </button>
                </div>
            }>
                <div style={{ overflowX: 'auto', paddingBottom: '10px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
                        <thead>
                            <tr>
                                {['Location ID', 'Name & Address', 'Type', 'Zone', 'Customers', 'Power Status', 'Load Utilization', 'Engineer', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                           {data.serviceLocations.map(loc => (
                                <tr key={loc.id}>
                                    <td style={{...tdStyle, fontWeight: '600', color: 'var(--primary-color)'}}>{loc.id}</td>
                                    <td style={tdStyle}>
                                        <p style={{fontWeight: 600}}>{loc.name}</p>
                                        <p style={{color: 'var(--grey-font-color)', fontSize: '12px'}}>{loc.address}</p>
                                    </td>
                                    <td style={tdStyle}>
                                        <div style={{display: 'flex', alignItems: 'center'}}>
                                            {getTypeIcon(loc.type)}
                                            <span>{loc.type}</span>
                                        </div>
                                    </td>
                                    <td style={tdStyle}>{loc.zone}</td>
                                    <td style={tdStyle}>
                                        <p style={{fontWeight: 500}}>{loc.customers}</p>
                                        <p style={{color: 'var(--grey-font-color)', fontSize: '12px'}}>{loc.activeCustomers} active</p>
                                    </td>
                                    <td style={tdStyle}><span style={getPillStyle(loc.powerStatus)}>{loc.powerStatus}</span></td>
                                    <td style={{...tdStyle, minWidth: '150px'}}><LoadUtilizationBar value={loc.loadUtilization} text={loc.load} /></td>
                                    <td style={tdStyle}>
                                         <p style={{fontWeight: 500}}>{loc.engineer}</p>
                                        <p style={{color: loc.issues > 0 ? 'var(--error-color)' : 'var(--grey-font-color)', fontSize: '12px'}}>{loc.issues} issues</p>
                                    </td>
                                    <td style={tdStyle}>
                                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.view}</button>
                                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.edit}</button>
                                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.send}</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

             {/* Quick Actions */}
            <Card title="Quick Actions">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                    {data.quickActions.map(action => (
                        <div key={action.title} style={{ background: action.color, borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', cursor: 'pointer'}}>
                            <div style={{ color: action.iconColor, width: '36px', height: '36px' }}>{ICONS[action.icon]}</div>
                            <h4 style={{ fontWeight: 600, fontSize: '16px' }}>{action.title}</h4>
                            <p style={{ fontSize: '12px', color: 'var(--grey-font-color)', flexGrow: 1 }}>{action.description}</p>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default LocationManagementPage;