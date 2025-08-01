import React from 'react';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const SchedulePage = () => {
    const data = DUMMY_DATA.schedulePage;

    const getPillStyle = (type: string, value: string): React.CSSProperties => {
        const baseStyle: React.CSSProperties = { padding: '5px 12px', borderRadius: '14px', fontSize: '12px', fontWeight: '600', textAlign: 'center', display: 'inline-block' };
        let colors: React.CSSProperties = {};
        switch (value) {
            case 'Critical': colors = { background: 'rgba(220, 53, 69, 0.1)', color: 'var(--error-color)' }; break;
            case 'High': colors = { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }; break;
            case 'Medium': colors = { background: 'rgba(13, 110, 253, 0.1)', color: 'var(--primary-color)' }; break;
            case 'Low': colors = { background: 'rgba(25, 135, 84, 0.1)', color: 'var(--success-color)' }; break;
            case 'Scheduled': colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)' }; break;
            case 'In Progress': colors = { background: 'rgba(13, 110, 253, 0.1)', color: 'var(--primary-color)' }; break;
            default: colors = { background: 'rgba(108, 117, 125, 0.1)', color: 'var(--grey-font-color)' };
        }
        return { ...baseStyle, ...colors };
    };

    const getInitials = (name: string = '') => {
        const parts = name.split(' ');
        if (parts.length > 1 && parts[0] && parts[1]) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };
    
    const thStyle: React.CSSProperties = { padding: '12px 15px', textAlign: 'left', fontWeight: '600', color: 'var(--grey-font-color)', background: 'var(--white-color)', textTransform: 'uppercase', fontSize: '12px', borderBottom: '1px solid var(--border-color)' };
    const tdStyle: React.CSSProperties = { padding: '15px', borderBottom: '1px solid var(--border-color)', verticalAlign: 'middle', fontSize: '14px' };
    
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                <div>
                    <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Work Schedule</h1>
                    <p style={{ color: 'var(--grey-font-color)' }}>Manage field engineer schedules and appointments</p>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <select style={{ padding: '10px 15px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', fontWeight: '500' }}>
                        <option>All Engineers</option>
                    </select>
                    <select style={{ padding: '10px 15px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px', fontWeight: '500' }}>
                        <option>Week View</option>
                    </select>
                    <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {ICONS.plus} Schedule Work
                    </button>
                </div>
            </div>
            
            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
                {data.stats.map(stat => (
                    <div key={stat.title} style={{ background: stat.bgColor, padding: '20px', borderRadius: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div style={{ color: stat.iconColor, marginBottom: '15px' }}>{ICONS[stat.icon]}</div>
                        <div>
                            <h3 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--font-color)' }}>{stat.value}</h3>
                            <p style={{ color: 'var(--font-color)', fontSize: '14px', marginBottom: '4px' }}>{stat.title}</p>
                            <p style={{ fontSize: '12px', color: 'var(--grey-font-color)' }}>{stat.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'start' }}>
                <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
                    <Card title="">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                             <h3 style={{ fontWeight: '600', fontSize: '18px' }}>Today's Schedule</h3>
                             <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--grey-font-color)'}}>
                                {ICONS.chevronLeft}
                                <span style={{fontWeight: 500, fontSize: '14px', color: 'var(--font-color)'}}>Thursday, July 31, 2025</span>
                                {ICONS.chevronRight}
                             </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {data.todaySchedule.map(task => (
                            <div key={task.title} style={{background: 'var(--light-bg-color)', borderRadius: '8px', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px'}}>
                                    <span style={{color: 'var(--primary-color)'}}>{ICONS[task.icon]}</span>
                                    <div>
                                        <p style={{fontWeight: 600, fontSize: '15px'}}>{task.title}</p>
                                        <p style={{color: 'var(--grey-font-color)', fontSize: '13px'}}>{task.time} &nbsp;&nbsp; {ICONS.locations} {task.location}</p>
                                    </div>
                                </div>
                                <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                                    <span style={getPillStyle('status', task.status)}>{task.status}</span>
                                    <span style={getPillStyle('priority', task.priority)}>{task.priority}</span>
                                </div>
                            </div>
                        ))}
                        </div>
                    </Card>
                    <Card title="Upcoming Schedule" extra={ICONS.calendar}>
                        {data.upcomingSchedule.map(task => (
                             <div key={task.title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)'}}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px'}}>
                                    <span style={{color: 'var(--grey-font-color)'}}>{ICONS[task.icon]}</span>
                                    <div>
                                        <p style={{fontWeight: 500, fontSize: '15px'}}>{task.title}</p>
                                        <p style={{color: 'var(--grey-font-color)', fontSize: '13px'}}>{task.time} &nbsp;&nbsp; {ICONS.userCheck} {task.engineer}</p>
                                    </div>
                                </div>
                                <span style={getPillStyle('priority', task.priority)}>{task.priority}</span>
                            </div>
                        ))}
                    </Card>
                </div>
                <Card title="Engineer Availability" extra={ICONS.users}>
                    {data.engineerAvailability.map(eng => (
                        <div key={eng.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-color)'}}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px'}}>
                                <div style={{width: '40px', height: '40px', borderRadius: '50%', background: 'var(--light-bg-color)', color: 'var(--primary-color)', display: 'grid', placeItems: 'center', fontWeight: 600}}>
                                    {eng.initials}
                                </div>
                                <div>
                                    <p style={{fontWeight: 600, fontSize: '14px'}}>{eng.name}</p>
                                    <p style={{color: 'var(--grey-font-color)', fontSize: '12px'}}>{eng.role}</p>
                                </div>
                            </div>
                            <div style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--success-color)'}}>
                                <span style={{width: '8px', height: '8px', background: 'var(--success-color)', borderRadius: '50%'}}></span>
                                Available
                            </div>
                        </div>
                    ))}
                </Card>
            </div>

            {/* All Schedules Table */}
            <Card title="All Schedules" extra={
                 <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <span style={{ position: 'absolute', left: '15px', color: 'var(--grey-font-color)' }}>{ICONS.search}</span>
                        <input type="search" placeholder="Search schedules..." style={{ width: '250px', padding: '10px 10px 10px 45px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--white-color)', fontSize: '14px' }} />
                    </div>
                     <button style={{ background: 'transparent', border: '1px solid var(--border-color)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--font-color)' }}>
                        {ICONS.filter}
                        <span>Filter</span>
                    </button>
                </div>
            }>
                <div style={{ overflowX: 'auto', paddingBottom: '10px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
                        <thead>
                            <tr>
                                {['Schedule ID', 'Work Details', 'Engineer', 'Customer', 'Date & Time', 'Status', 'Priority', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                           {data.allSchedules.map(item => (
                                <tr key={item.id}>
                                    <td style={{...tdStyle, fontWeight: '600', color: 'var(--primary-color)'}}>{item.id}</td>
                                    <td style={tdStyle}>
                                        <p style={{fontWeight: 500}}>{item.work}</p>
                                        <p style={{color: 'var(--grey-font-color)', fontSize: '12px'}}>{ICONS.clock} {item.duration}</p>
                                    </td>
                                    <td style={tdStyle}>
                                        <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                                            <div style={{width: '32px', height: '32px', borderRadius: '50%', background: 'var(--light-bg-color)', color: 'var(--primary-color)', display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: '12px'}}>
                                                {item.initials}
                                            </div>
                                            <span>{item.engineer}</span>
                                        </div>
                                    </td>
                                    <td style={tdStyle}>
                                        <p style={{fontWeight: 500}}>{item.customer}</p>
                                        <p style={{color: 'var(--grey-font-color)', fontSize: '12px'}}>{item.location}</p>
                                    </td>
                                    <td style={tdStyle}>
                                        <p style={{fontWeight: 500}}>{item.date}</p>
                                        <p style={{color: 'var(--grey-font-color)', fontSize: '12px'}}>{item.time}</p>
                                    </td>
                                    <td style={tdStyle}><span style={getPillStyle('status', item.status)}>{item.status}</span></td>
                                    <td style={tdStyle}><span style={getPillStyle('priority', item.priority)}>{item.priority}</span></td>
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

export default SchedulePage;