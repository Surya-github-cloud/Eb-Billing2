import React, { useState, useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const DeviceManagementPage = () => {
    const pageData = DUMMY_DATA.deviceManagementPage;
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('All Types');
    const [statusFilter, setStatusFilter] = useState('All Status');

    const filteredDevices = useMemo(() => {
        return pageData.devices.filter(device => {
            const searchLower = searchTerm.toLowerCase();
            const typeMatch = typeFilter === 'All Types' || device.type === typeFilter;
            const statusMatch = statusFilter === 'All Status' || device.status === statusFilter;
            const searchMatch = !searchTerm ||
                device.id.toLowerCase().includes(searchLower) ||
                device.type.toLowerCase().includes(searchLower) ||
                device.model.toLowerCase().includes(searchLower) ||
                device.location.toLowerCase().includes(searchLower) ||
                device.subLocation.toLowerCase().includes(searchLower);

            return typeMatch && statusMatch && searchMatch;
        });
    }, [searchTerm, typeFilter, statusFilter, pageData.devices]);

    const getStatusPillStyle = (status: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '500', textAlign: 'center', display: 'inline-block' };
        let colors: React.CSSProperties = {};
        switch (status) {
            case 'Online': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            case 'Offline': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
            case 'Warning': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            case 'Maintenance': colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)' }; break;
            default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--secondary-color)' };
        }
        return { ...baseStyle, ...colors };
    };
    
    const getStatusIcon = (status: string) => {
        const iconStyle: React.CSSProperties = { marginRight: '8px', verticalAlign: 'middle', width: '24px', height: '24px', padding: '4px', borderRadius: '50%' };
        switch (status) {
            case 'Online': return <span style={{...iconStyle, background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)'}}>{ICONS.check}</span>;
            case 'Offline': return <span style={{...iconStyle, background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)'}}>X</span>;
            case 'Warning': return <span style={{...iconStyle, background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)'}}>{ICONS.alert}</span>;
            case 'Maintenance': return <span style={{...iconStyle, background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)'}}>{ICONS.settings}</span>;
            default: return null;
        }
    };

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div style={{ background: 'var(--white-color)', padding: '5px 10px', borderRadius: '6px', boxShadow: 'var(--card-shadow)', border: '1px solid var(--border-color)'}}>
                    <p style={{ fontWeight: '600' }}>{`${payload[0].name}: ${payload[0].value}`}</p>
                </div>
            );
        }
        return null;
    };
    
    const thStyle: React.CSSProperties = { padding: '12px 15px', textAlign: 'left', fontWeight: '600', color: 'var(--grey-font-color)', background: 'var(--light-bg-color)', textTransform: 'uppercase', fontSize: '12px' };
    const tdStyle: React.CSSProperties = { padding: '12px 15px', borderBottom: '1px solid var(--border-color)', verticalAlign: 'middle' };


    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Device Management</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Monitor and manage field devices</p>
                </div>
                <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {ICONS.plus} Add Device
                </button>
            </div>
            
            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
                {pageData.stats.map(stat => (
                    <Card key={stat.title} title="" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                             <div>
                                <p style={{ fontSize: '14px', color: 'var(--grey-font-color)' }}>{stat.title}</p>
                                <h3 style={{ fontSize: '32px', fontWeight: 700, margin: '8px 0' }}>{stat.value}</h3>
                                <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{stat.subtitle}</p>
                            </div>
                            <div style={{ color: 'var(--grey-font-color)' }}>{ICONS[stat.icon]}</div>
                        </div>
                    </Card>
                ))}
            </div>

             {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px' }}>
                <Card title="Device Status">
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie data={pageData.deviceStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} stroke="none">
                                {pageData.deviceStatus.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                            <Legend iconType="circle" iconSize={10} verticalAlign="middle" align="right" layout="vertical"
                                formatter={(value, entry: any) => (
                                    <span style={{ color: 'var(--font-color)' }}>{value} - <strong style={{ color: 'var(--font-color)'}}>{entry.payload.value}</strong></span>
                                )}
                            />
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Device Types">
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={pageData.deviceTypes} layout="vertical" margin={{ top: 0, right: 20, left: 30, bottom: 0 }}>
                            <XAxis type="number" hide />
                            <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={100} tick={{ fill: 'var(--grey-font-color)' }} />
                            <Bar dataKey="value" barSize={25} radius={[0, 4, 4, 0]} fill="#0D6EFD" />
                            <Tooltip cursor={false} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px' }}>
                <Card title="Battery Level Trends">
                    <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={pageData.batteryLevelTrends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} />
                             <XAxis dataKey="time" tick={{ fill: 'var(--grey-font-color)' }} />
                             <YAxis tick={{ fill: 'var(--grey-font-color)' }} />
                             <Tooltip formatter={(value: number) => `${value}%`}/>
                             <Line type="monotone" dataKey="level" stroke="#198754" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Signal Strength by Location">
                     <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={pageData.signalStrength} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: 'var(--grey-font-color)' }} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)' }}/>
                             <Tooltip formatter={(value: number) => `${value}%`} />
                            <Bar dataKey="strength" fill="#6366F1" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            <Card title="Maintenance Schedule">
                <ResponsiveContainer width="100%" height={150}>
                    <AreaChart data={pageData.maintenanceSchedule} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" tick={{ fill: 'var(--grey-font-color)' }} />
                        <YAxis tick={{ fill: 'var(--grey-font-color)' }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="value" stroke="#F59E0B" fill="rgba(245, 158, 11, 0.2)" />
                    </AreaChart>
                </ResponsiveContainer>
            </Card>

            {/* Devices Table */}
            <Card title="">
                 {/* Search and Filter */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flexGrow: 1, display: 'flex', alignItems: 'center', minWidth: '300px' }}>
                        <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                        <input type="search" placeholder="Search devices..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '100%', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                    </div>
                    <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', color: 'var(--font-color)' }}>
                        <option>All Types</option>
                        <option>Smart Meter</option>
                        <option>Transformer</option>
                        <option>Distribution Panel</option>
                    </select>
                     <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', color: 'var(--font-color)' }}>
                        <option>All Status</option>
                        <option>Online</option>
                        <option>Offline</option>
                        <option>Warning</option>
                        <option>Maintenance</option>
                    </select>
                </div>
                
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', fontSize: '14px', minWidth: '900px' }}>
                        <thead>
                            <tr>
                                {['DEVICE', 'TYPE & MODEL', 'LOCATION', 'STATUS', 'BATTERY'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDevices.map(device => (
                                <tr key={device.id}>
                                    <td style={{...tdStyle, fontWeight: '600'}}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            {getStatusIcon(device.status)}
                                            <span>{device.id}</span>
                                        </div>
                                    </td>
                                    <td style={tdStyle}>
                                        <div style={{fontWeight: 500}}>{device.type}</div>
                                        <div style={{color: 'var(--grey-font-color)', fontSize: '12px'}}>{device.model}</div>
                                    </td>
                                    <td style={tdStyle}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{color: 'var(--grey-font-color)'}}>{ICONS.locations}</span>
                                            <div>
                                                <div>{device.location}</div>
                                                {device.subLocation && <div style={{color: 'var(--grey-font-color)', fontSize: '12px'}}>{device.subLocation}</div>}
                                            </div>
                                        </div>
                                    </td>
                                    <td style={tdStyle}><span style={getStatusPillStyle(device.status)}>{device.status}</span></td>
                                    <td style={tdStyle}>{device.battery === 'N/A' ? 'N/A' : device.battery === null ? ICONS.battery : `${device.battery}%`}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default DeviceManagementPage;