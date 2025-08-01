import React from 'react';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const FieldEngineerDashboard = () => {
    const data = DUMMY_DATA.fieldEngineerDashboard;

    const getPillStyle = (type: string, value: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '500', textAlign: 'center' };
        let colors: React.CSSProperties = {};

        if (type === 'priority') {
            switch (value) {
                case 'High': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
                case 'Medium': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
                case 'Low': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
                default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--secondary-color)' };
            }
        } else if (type === 'status') {
            switch (value) {
                case 'In Progress': colors = { background: 'rgba(13, 110, 253, 0.1)', color: 'var(--primary-color)' }; break;
                case 'Pending': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
                case 'Completed': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
                case 'Online': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
                case 'Offline': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
                case 'Warning': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
                default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--secondary-color)' };
            }
        }
        return { ...baseStyle, ...colors };
    };

    const BatteryCell = ({ value }: { value: number | null }) => {
        if (value === null) return <span style={{color: 'var(--grey-font-color)'}}>N/A</span>;
        const color = value > 50 ? 'var(--success-color)' : value > 20 ? 'var(--warning-color)' : 'var(--error-color)';
        return <span style={{ color, fontWeight: 500 }}>{value}%</span>;
    };

    const thStyle: React.CSSProperties = { padding: '12px', textAlign: 'left', fontWeight: '600' };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Field Engineer Dashboard</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Manage work orders, device maintenance, and field operations</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>{ICONS.plus} New Work Order</button>
                    <button style={{ background: 'var(--white-color)', color: 'var(--font-color)', border: '1px solid var(--border-color)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>{ICONS.generate} Generate Report</button>
                </div>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px' }}>
                {data.stats.map(stat => (
                    <div key={stat.title} style={{ background: 'var(--white-color)', padding: '20px', borderRadius: '12px', boxShadow: 'var(--card-shadow)' }}>
                        <div style={{ color: 'var(--grey-font-color)', marginBottom: '12px' }}>{ICONS[stat.icon]}</div>
                        <p style={{ color: 'var(--grey-font-color)', fontSize: '14px', textTransform: 'capitalize' }}>{stat.title}</p>
                        <h3 style={{ fontSize: '28px', fontWeight: 600, margin: '4px 0' }}>{stat.value}</h3>
                        <p style={{ fontSize: '12px', color: stat.changeColor }}>{stat.change}</p>
                    </div>
                ))}
            </div>

            {/* Search and Filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--white-color)', padding: '12px', borderRadius: '12px', boxShadow: 'var(--card-shadow)' }}>
                <div style={{ position: 'relative', flexGrow: 1, display: 'flex', alignItems: 'center' }}>
                    <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                    <input type="search" placeholder="Search work orders, devices, or locations..." style={{ width: '100%', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                </div>
                <button style={{ background: 'transparent', border: '1px solid var(--border-color)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--font-color)' }}>
                    {ICONS.filter}
                    <span>Filter</span>
                </button>
            </div>

            {/* Work Orders Table */}
            <Card title="Work Orders" extra={<span style={{ fontSize: '14px', color: 'var(--grey-font-color)' }}>{data.workOrders.length} orders</span>}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                        <thead style={{ background: 'var(--light-bg-color)' }}>
                            <tr>
                                {['Order ID', 'Type', 'Location', 'Customer', 'Priority', 'Status', 'Due Date', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {data.workOrders.map(order => (
                                <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '12px', fontWeight: '500' }}>{order.id}</td>
                                    <td style={{ padding: '12px' }}>{order.type}</td>
                                    <td style={{ padding: '12px' }}>{order.location}</td>
                                    <td style={{ padding: '12px' }}>{order.customer}</td>
                                    <td style={{ padding: '12px' }}><span style={getPillStyle('priority', order.priority)}>{order.priority}</span></td>
                                    <td style={{ padding: '12px' }}><span style={getPillStyle('status', order.status)}>{order.status}</span></td>
                                    <td style={{ padding: '12px' }}>{order.dueDate}</td>
                                    <td style={{ padding: '12px', display: 'flex', gap: '10px', color: 'var(--grey-font-color)' }}>
                                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--success-color)' }}>{ICONS.check}</button>
                                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.edit}</button>
                                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--error-color)' }}>{ICONS.delete}</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Device Management Table */}
            <Card title="Device Management" extra={<span style={{ fontSize: '14px', color: 'var(--grey-font-color)' }}>{data.deviceManagement.length} devices</span>}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                        <thead style={{ background: 'var(--light-bg-color)' }}>
                            <tr>
                                {['Device ID', 'Type', 'Model', 'Location', 'Status', 'Battery', 'Next Maintenance', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {data.deviceManagement.map(device => (
                                <tr key={device.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '12px', fontWeight: '500' }}>{device.id}</td>
                                    <td style={{ padding: '12px' }}>{device.type}</td>
                                    <td style={{ padding: '12px' }}>{device.model}</td>
                                    <td style={{ padding: '12px' }}>{device.location}</td>
                                    <td style={{ padding: '12px' }}><span style={getPillStyle('status', device.status)}>{device.status}</span></td>
                                    <td style={{ padding: '12px' }}><BatteryCell value={device.battery} /></td>
                                    <td style={{ padding: '12px' }}>{device.nextMaintenance}</td>
                                    <td style={{ padding: '12px', display: 'flex', gap: '10px', color: 'var(--grey-font-color)' }}>
                                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.check}</button>
                                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.edit}</button>
                                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.wrench}</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Bottom Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                <Card title="Today's Schedule" extra={<span style={{color: 'var(--grey-font-color)'}}>{ICONS.calendar}</span>}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {data.todaySchedule.map(item => (
                            <div key={item.title} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.priority === 'high' ? 'var(--error-color)' : item.priority === 'medium' ? 'var(--warning-color)' : 'var(--success-color)', flexShrink: 0 }}></span>
                                <div>
                                    <p style={{ fontWeight: 500 }}>{item.title}</p>
                                    <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{item.location}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
                <Card title="Equipment Status" extra={<span style={{color: 'var(--grey-font-color)'}}>{ICONS.lightning}</span>}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {data.equipmentStatus.map(item => (
                            <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <p>{item.name}</p>
                                <p style={{ fontWeight: 500, color: 'var(--success-color)' }}>{item.status}</p>
                            </div>
                        ))}
                    </div>
                </Card>
                <Card title="Quick Tools" extra={<span style={{color: 'var(--grey-font-color)'}}>{ICONS.wrench}</span>}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {data.quickTools.map(item => (
                            <div key={item.title}>
                                <a href="#" style={{ fontWeight: 500, color: 'var(--primary-color)', textDecoration: 'none' }}>{item.title}</a>
                                <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default FieldEngineerDashboard;
