import React, { useState, useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const MeterManagementPage = () => {
    const data = DUMMY_DATA.meterManagementPage;
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4;

    const paginatedMeters = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return data.meters.slice(startIndex, endIndex);
    }, [currentPage, data.meters]);

    const totalPages = Math.ceil(data.meters.length / itemsPerPage);

    const getPillStyle = (type: 'status' | 'tariff', value: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '500', textAlign: 'center', display: 'inline-block' };
        let colors: React.CSSProperties = {};
        if (type === 'status') {
            switch (value) {
                case 'Online': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
                case 'Offline': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
                case 'Warning': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
                case 'Maintenance': colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)' }; break;
            }
        } else if (type === 'tariff') {
             switch (value) {
                case 'Resid': colors = { background: 'rgba(13, 202, 240, 0.1)', color: 'var(--info-color)' }; break;
                case 'Comm': colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--secondary-color)' }; break;
                case 'Indr': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            }
        }
        return { ...baseStyle, ...colors };
    };
    
    const ProgressBar = ({ label, value, color }: { label: string, value: number, color: string }) => (
        <div style={{ width: '80px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '2px' }}>
                <span>{label}</span>
                <span style={{ fontWeight: 600 }}>{value}%</span>
            </div>
            <div style={{ height: '6px', background: 'var(--light-bg-color)', borderRadius: '3px' }}>
                <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: '3px' }}></div>
            </div>
        </div>
    );
    
    const thStyle: React.CSSProperties = { padding: '12px 15px', textAlign: 'left', fontWeight: '600', color: 'var(--grey-font-color)', background: '#F8F9FA', textTransform: 'uppercase', fontSize: '12px' };
    const tdStyle: React.CSSProperties = { padding: '15px', borderBottom: '1px solid var(--border-color)', verticalAlign: 'top' };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Meter Management</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Monitor and manage all electricity meters</p>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <button style={{ background: 'var(--white-color)', color: 'var(--font-color)', border: '1px solid var(--border-color)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {ICONS.export} Export Data
                    </button>
                    <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {ICONS.plus} Add Meter
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
                {data.stats.map(stat => (
                    <Card key={stat.title} title="">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div style={{ color: 'var(--grey-font-color)' }}>{ICONS[stat.icon]}</div>
                            <div>
                                <h3 style={{ fontSize: '28px', fontWeight: 700, margin: '0 0 4px 0' }}>{stat.value}</h3>
                                <p style={{ fontSize: '14px', color: 'var(--font-color)' }}>{stat.title}</p>
                                <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{stat.subtitle}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1.5fr 1fr', gap: '24px', alignItems: 'stretch' }}>
                <Card title="Meter Status">
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie data={data.meterStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={5} stroke="none">
                                {data.meterStatus.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                            <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" 
                                formatter={(value, entry: any) => <span style={{ color: 'var(--grey-font-color)' }}>{value}: <strong style={{color: 'var(--font-color)'}}>{entry.payload.value}</strong></span>}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Location Distribution">
                     <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={data.locationDistribution} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} />
                             <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                             <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                             <Tooltip cursor={{fill: 'rgba(248, 249, 250, 0.5)'}} />
                             <Legend wrapperStyle={{fontSize: '12px'}}/>
                             <Bar name="Online" dataKey="online" fill="var(--success-color)" barSize={15} radius={[4, 4, 0, 0]} />
                             <Bar name="Issues" dataKey="issues" fill="var(--error-color)" barSize={15} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Battery Levels">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, justifyContent: 'center' }}>
                         {data.batteryLevels.levels.map(level => (
                             <div key={level.range} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                                 <span style={{ color: 'var(--grey-font-color)' }}>{level.range}</span>
                                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                     <div style={{width: '60px', height: '6px', background: 'var(--light-bg-color)', borderRadius: '3px'}}>
                                         <div style={{width: `${(level.count / data.batteryLevels.totalSmartMeters) * 100}%`, height: '100%', background: 'var(--primary-color)', borderRadius: '3px'}}></div>
                                     </div>
                                     <span style={{ fontWeight: '600', width: '20px', textAlign: 'right' }}>{level.count}</span>
                                 </div>
                             </div>
                         ))}
                    </div>
                     <p style={{ fontSize: '12px', color: 'var(--grey-font-color)', textAlign: 'center', marginTop: '10px' }}>Smart Meters Only: <strong>{data.batteryLevels.totalSmartMeters} total</strong></p>
                </Card>
            </div>

            {/* Consumption Chart */}
            <Card title="Monthly Consumption Trends">
                <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={data.consumptionTrends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="consumptionGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: 'var(--grey-font-color)' }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(value: number) => `${value} kWh`} />
                        <Area type="monotone" dataKey="value" stroke="var(--primary-color)" strokeWidth={2} fillOpacity={1} fill="url(#consumptionGradient)" />
                    </AreaChart>
                </ResponsiveContainer>
            </Card>

            {/* Meters Table */}
            <Card title="">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
                     <div style={{ position: 'relative', flexGrow: 1, display: 'flex', alignItems: 'center', minWidth: '300px' }}>
                        <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                        <input type="search" placeholder="Search meters by ID, customer name, or location..." style={{ width: '100%', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', color: 'var(--font-color)' }}>
                            <option>All Status</option>
                        </select>
                        <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', color: 'var(--font-color)' }}>
                            <option>All Locations</option>
                        </select>
                        <button style={{ padding: '10px 15px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            {ICONS.refresh} Refresh
                        </button>
                    </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', minWidth: '1200px' }}>
                        <thead>
                            <tr>
                                <th style={thStyle}><input type="checkbox" /></th>
                                {['Meter Info', 'Customer', 'Status', 'Battery/Signal', 'Consumption', 'Last Reading', 'Tariff'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedMeters.map(meter => (
                                <tr key={meter.id}>
                                    <td style={tdStyle}><input type="checkbox" /></td>
                                    <td style={tdStyle}>
                                        <p style={{ fontWeight: 600, color: 'var(--primary-color)' }}>{meter.id}</p>
                                        <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{meter.type}</p>
                                        <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{meter.location}</p>
                                    </td>
                                    <td style={tdStyle}>
                                        <p style={{ fontWeight: 500 }}>{meter.customer}</p>
                                        <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{meter.customerLocation}</p>
                                    </td>
                                    <td style={tdStyle}><span style={getPillStyle('status', meter.status)}>{meter.status}</span></td>
                                    <td style={tdStyle}>
                                        {meter.battery !== null ? (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                <ProgressBar label="Bat" value={meter.battery} color="var(--success-color)" />
                                                <ProgressBar label="Sig" value={meter.signal!} color="var(--primary-color)" />
                                            </div>
                                        ) : 'N/A'}
                                    </td>
                                    <td style={tdStyle}>
                                        <p style={{ fontWeight: 600 }}>{meter.consumption}</p>
                                        <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>Current: {meter.currentReading}</p>
                                        <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>Previous: {meter.prevReading}</p>
                                    </td>
                                    <td style={tdStyle}>{meter.lastReading}</td>
                                    <td style={tdStyle}><span style={getPillStyle('tariff', meter.tariff)}>{meter.tariff}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '20px' }}>
                    <p style={{ fontSize: '14px', color: 'var(--grey-font-color)' }}>Showing {data.meters.length} of {data.meters.length} meters</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                         <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--white-color)', cursor: 'pointer' }}>Previous</button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button key={page} onClick={() => setCurrentPage(page)} style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid var(--border-color)', background: currentPage === page ? 'var(--primary-color)' : 'var(--white-color)', color: currentPage === page ? 'white' : 'black', cursor: 'pointer' }}>{page}</button>
                        ))}
                         <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--white-color)', cursor: 'pointer' }}>Next</button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default MeterManagementPage;