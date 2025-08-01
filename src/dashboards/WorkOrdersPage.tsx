import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const WorkOrdersPage = () => {
    const data = DUMMY_DATA.workOrdersPage;

    const getPillStyle = (type: string, value: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', textAlign: 'center', display: 'inline-block' };
        let colors: React.CSSProperties = {};
        switch (value) {
            case 'Critical': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
            case 'High': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            case 'Medium': colors = { background: 'rgba(13, 110, 253, 0.1)', color: 'var(--primary-color)' }; break;
            case 'Low': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            case 'In Progress': colors = { background: 'rgba(99, 102, 241, 0.1)', color: '#6366F1' }; break;
            case 'Pending': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            case 'Assigned': colors = { background: 'rgba(13, 110, 253, 0.1)', color: 'var(--primary-color)' }; break;
            case 'Completed': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--secondary-color)' };
        }
        return { ...baseStyle, ...colors };
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'In Progress': return ICONS.clock;
            case 'Pending': return ICONS.alert;
            case 'Assigned': return ICONS.userCheck;
            case 'Completed': return ICONS.check;
            default: return ICONS.clock;
        }
    };

    const thStyle: React.CSSProperties = { padding: '12px 15px', textAlign: 'left', fontWeight: '600', background: 'var(--light-bg-color)', borderBottom: '1px solid var(--border-color)' };
    const tdStyle: React.CSSProperties = { padding: '12px 15px', borderBottom: '1px solid var(--border-color)', verticalAlign: 'middle' };

    const priorityColors = { Critical: '#DC3545', High: '#F59E0B', Medium: '#0D6EFD', Low: '#198754' };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Work Orders</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Manage and track field work assignments</p>
                </div>
                <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {ICONS.plus} Create Work Order
                </button>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
                {data.stats.map(stat => (
                    <Card key={stat.title} title={stat.title} style={{ padding: '15px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <h3 style={{ fontSize: '36px', fontWeight: 700 }}>{stat.value}</h3>
                                <p style={{ fontSize: '14px', color: 'var(--grey-font-color)' }}>{stat.subtitle}</p>
                            </div>
                            <div style={{ color: 'var(--grey-font-color)' }}>{ICONS[stat.icon]}</div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                <Card title="Status Distribution">
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={data.statusDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={2} stroke="none">
                                {data.statusDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                            <Legend iconType="circle" iconSize={10} verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px' }} formatter={(value, entry) => <span style={{ color: 'var(--grey-font-color)', marginLeft: '5px' }}>{value}</span>} />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Priority Levels">
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={data.priorityLevels} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
                             <YAxis stroke="var(--border-color)" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} />
                             <XAxis dataKey="name" stroke="var(--border-color)" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} />
                             <Tooltip cursor={{fill: 'rgba(248, 249, 250, 0.5)'}} contentStyle={{borderRadius: '8px', boxShadow: 'var(--card-shadow)', border: 'none'}} />
                             <Bar dataKey="value" barSize={30} radius={[4, 4, 0, 0]}>
                                {data.priorityLevels.map((entry, index) => <Cell key={`cell-${index}`} fill={priorityColors[entry.name as keyof typeof priorityColors]} />)}
                             </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Daily Trends">
                     <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={data.dailyTrends} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                            <XAxis dataKey="date" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{borderRadius: '8px', boxShadow: 'var(--card-shadow)', border: 'none'}} />
                            <Legend verticalAlign="top" height={36} />
                            <Line type="monotone" name="Created" dataKey="created" stroke="#0D6EFD" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}} />
                            <Line type="monotone" name="Completed" dataKey="completed" stroke="#198754" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            
            {/* Work Orders Table */}
            <Card title="">
                 {/* Search and Filter */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flexGrow: 1, display: 'flex', alignItems: 'center', minWidth: '300px' }}>
                        <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                        <input type="search" placeholder="Search work orders..." style={{ width: '100%', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                    </div>
                    <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }}>
                        <option>All Status</option>
                    </select>
                     <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }}>
                        <option>All Priority</option>
                    </select>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', minWidth: '900px' }}>
                        <thead>
                            <tr>
                                {['ORDER ID', 'TYPE', 'CUSTOMER', 'LOCATION', 'PRIORITY', 'STATUS', 'ASSIGNED TO', 'DUE DATE'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {data.workOrders.map(order => (
                                <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{...tdStyle, fontWeight: '600'}}>
                                        <span style={{color: 'var(--grey-font-color)', marginRight: '8px', verticalAlign: 'middle'}}>{getStatusIcon(order.status)}</span>
                                        {order.id}
                                    </td>
                                    <td style={tdStyle}>{order.type}</td>
                                    <td style={tdStyle}>{order.customer}</td>
                                    <td style={tdStyle}>{order.location}</td>
                                    <td style={tdStyle}><span style={getPillStyle('priority', order.priority)}>{order.priority}</span></td>
                                    <td style={tdStyle}><span style={getPillStyle('status', order.status)}>{order.status}</span></td>
                                    <td style={tdStyle}>{order.assignedTo}</td>
                                    <td style={tdStyle}>{order.dueDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

        </div>
    );
};

export default WorkOrdersPage;