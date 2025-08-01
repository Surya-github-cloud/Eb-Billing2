import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const FieldReportsPage = () => {
    const data = DUMMY_DATA.fieldReportsPage;

    const ArrowUp = () => <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3.33331L3.33333 7.99998M8 3.33331L12.6667 7.99998M8 3.33331V12.6666" stroke="var(--success-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    
    const getPillStyle = (type: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '5px 12px', borderRadius: '14px', fontSize: '12px', fontWeight: '600', textAlign: 'center', display: 'inline-block' };
        let colors: React.CSSProperties = {};
        switch (type) {
            case 'Critical': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
            case 'High': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            case 'Medium': colors = { background: 'rgba(13, 110, 253, 0.1)', color: 'var(--primary-color)' }; break;
            case 'Low': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            case 'Installation': case 'Maintenance': case 'Emergency': case 'Inspection': case 'Investigation':
                colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)' }; break;
            case 'Completed': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            case 'In Progress': colors = { background: 'rgba(13, 110, 253, 0.1)', color: 'var(--primary-color)' }; break;
            case 'Pending': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)' };
        }
        return { ...baseStyle, ...colors };
    };

    const getStatusIcon = (status: string) => {
        const baseStyle: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', borderRadius: '50%', marginRight: '10px'};
        let specificStyle: React.CSSProperties = {};
        let icon;
        switch(status) {
            case 'Completed': specificStyle = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)'}; icon = ICONS.check; break;
            case 'In Progress': specificStyle = { background: 'rgba(13, 110, 253, 0.1)', color: 'var(--primary-color)'}; icon = ICONS.clock; break;
            case 'Pending': specificStyle = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)'}; icon = ICONS.alert; break;
            default: return null;
        }
        return <span style={{...baseStyle, ...specificStyle}}>{icon}</span>;
    };
    
    const StarRating = ({ rating }: { rating: number }) => {
        return (
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#FFC107' }}>
                {[...Array(5)].map((_, i) => (
                    i < Math.round(rating) ? ICONS.star : ICONS.starEmpty
                ))}
            </div>
        );
    };
    
    const PerformanceBar = ({ value }: { value: number }) => {
        return (
            <div style={{width: '100px', height: '8px', background: 'var(--light-bg-color)', borderRadius: '4px'}}>
                <div style={{width: `${value}%`, height: '100%', background: 'var(--success-color)', borderRadius: '4px'}}></div>
            </div>
        );
    };

    const thStyle: React.CSSProperties = { padding: '12px 15px', textAlign: 'left', fontWeight: '600', color: 'var(--grey-font-color)', background: 'var(--white-color)', textTransform: 'uppercase', fontSize: '12px', borderBottom: '1px solid var(--border-color)' };
    const tdStyle: React.CSSProperties = { padding: '15px', borderBottom: '1px solid var(--border-color)', verticalAlign: 'middle', fontSize: '14px' };
    
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Field Reports</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Manage and track field work reports and documentation</p>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <select style={{ padding: '10px 15px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', fontWeight: '500' }}>
                        <option>Monthly</option>
                        <option>Weekly</option>
                        <option>Yearly</option>
                    </select>
                     <button style={{ background: 'var(--success-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {ICONS.export} Export Reports
                    </button>
                    <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {ICONS.plus} Create Report
                    </button>
                </div>
            </div>
            
            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
                {data.stats.map(stat => (
                    <div key={stat.title} style={{ background: stat.bgColor, padding: '20px', borderRadius: '12px' }}>
                        <div style={{ color: stat.iconColor, marginBottom: '15px' }}>{ICONS[stat.icon]}</div>
                        <p style={{ color: 'var(--font-color)', fontSize: '14px' }}>{stat.title}</p>
                        <h3 style={{ fontSize: '28px', fontWeight: 700, margin: '4px 0', color: 'var(--font-color)' }}>{stat.value}</h3>
                        {stat.subtitle ? <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{stat.subtitle}</p> :
                        <p style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--success-color)' }}>
                           <ArrowUp/> {stat.change}
                        </p>}
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '24px' }}>
                <Card title="Monthly Report Trends" extra={ICONS.reports}>
                     <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={data.reportTrends} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="month" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis yAxisId="left" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis yAxisId="right" orientation="right" tick={{ fill: 'var(--grey-font-color)', fontSize: 12 }} axisLine={false} tickLine={false} domain={[4, 5]}/>
                            <Tooltip contentStyle={{borderRadius: '8px', boxShadow: 'var(--card-shadow)', border: 'none'}} />
                            <Legend verticalAlign="top" height={36} />
                            <Line yAxisId="left" type="monotone" name="Reports Completed" dataKey="reports" stroke="#663399" strokeWidth={3} dot={{r: 5}} activeDot={{r: 7}} />
                            <Line yAxisId="right" type="monotone" name="Customer Satisfaction" dataKey="satisfaction" stroke="#32CD32" strokeWidth={3} dot={{r: 5}} activeDot={{r: 7}} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
                <Card title="Reports by Type" extra={ICONS.reports}>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={data.reportTypes} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={5} stroke="none">
                                {data.reportTypes.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                            <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" 
                                wrapperStyle={{ paddingLeft: '20px' }}
                                formatter={(value) => <span style={{ color: 'var(--grey-font-color)', marginLeft: '5px' }}>{value}</span>}/>
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            {/* Recent Field Reports Table */}
            <Card title="Recent Field Reports" extra={
                 <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                        <input type="search" placeholder="Search reports..." style={{ width: '250px', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                    </div>
                    <select style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }}>
                        <option>All Status</option>
                    </select>
                     <button style={{ background: 'transparent', border: '1px solid var(--border-color)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--font-color)' }}>
                        {ICONS.moreFilters}
                        <span>More Filters</span>
                    </button>
                </div>
            }>
                <div style={{ overflowX: 'auto', paddingBottom: '10px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
                        <thead>
                            <tr>
                                {['Report ID', 'Title', 'Type', 'Engineer', 'Date', 'Status', 'Priority', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                           {data.recentReports.map(report => (
                                <tr key={report.id}>
                                    <td style={{...tdStyle, fontWeight: '600', color: 'var(--primary-color)'}}>{report.id}</td>
                                    <td style={tdStyle}>
                                        <div style={{fontWeight: '500'}}>{report.title}</div>
                                        <div style={{color: 'var(--grey-font-color)', fontSize: '12px'}}>{report.location}</div>
                                    </td>
                                    <td style={tdStyle}><span style={getPillStyle(report.type)}>{report.type}</span></td>
                                    <td style={tdStyle}>{report.engineer}</td>
                                    <td style={tdStyle}>{report.date}</td>
                                    <td style={tdStyle}><div style={{display: 'flex', alignItems: 'center'}}>{getStatusIcon(report.status)} <span style={getPillStyle(report.status)}>{report.status}</span></div></td>
                                    <td style={tdStyle}><span style={getPillStyle(report.priority)}>{report.priority}</span></td>
                                    <td style={tdStyle}>
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--grey-font-color)' }}>{ICONS.view}</button>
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
            
            <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1.5fr', gap: '24px' }}>
                {/* Engineer Performance Table */}
                <Card title="Engineer Performance" extra={ICONS.satisfaction}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                            <thead>
                                <tr>
                                    {['Engineer', 'Reports', 'Avg. Time', 'Satisfaction', 'Performance'].map(h => <th key={h} style={{...thStyle, background: 'var(--light-bg-color)'}}>{h}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {data.engineerPerformance.map(eng => (
                                    <tr key={eng.engineer}>
                                        <td style={{...tdStyle, fontWeight: 500}}>{eng.engineer}</td>
                                        <td style={tdStyle}>{eng.reports}</td>
                                        <td style={tdStyle}>{eng.avgTime}</td>
                                        <td style={tdStyle}><StarRating rating={eng.satisfaction} /></td>
                                        <td style={tdStyle}><div style={{display: 'flex', alignItems: 'center', gap: '10px'}}><PerformanceBar value={eng.performance} /> <span>{eng.performance}%</span></div></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Quick Actions */}
                <Card title="Quick Actions">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', height: '100%' }}>
                        {data.quickActions.map(action => (
                            <div key={action.title} style={{ background: action.color, borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', cursor: 'pointer'}}>
                                <div style={{ color: action.iconColor, width: '36px', height: '36px' }}>{ICONS[action.icon]}</div>
                                <h4 style={{ fontWeight: 600, fontSize: '16px' }}>{action.title}</h4>
                                <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{action.description}</p>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default FieldReportsPage;