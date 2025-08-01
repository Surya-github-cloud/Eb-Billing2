import React from 'react';

interface CardProps {
    title: string;
    children: React.ReactNode;
    extra?: React.ReactNode;
    style?: React.CSSProperties;
}

const Card = ({ title, children, extra = null, style = {} }: CardProps) => (
    <div style={{
        background: 'var(--white-color)',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: 'var(--card-shadow)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        ...style
    }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontWeight: '600', fontSize: '18px' }}>{title}</h3>
            {extra && <div>{extra}</div>}
        </div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
            {children}
        </div>
    </div>
);

export default Card;
