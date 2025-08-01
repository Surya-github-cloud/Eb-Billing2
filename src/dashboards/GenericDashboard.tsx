import React from 'react';
import Card from '../components/ui/Card';

interface GenericDashboardProps {
    role: string;
}

const GenericDashboard = ({ role }: GenericDashboardProps) => (
    <Card title={`${role} Panel`}>
        <p>Welcome to the {role} dashboard. Features for this role are under development.</p>
    </Card>
);

export default GenericDashboard;
