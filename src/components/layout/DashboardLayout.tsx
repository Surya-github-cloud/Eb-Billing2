import React, { useState, useMemo } from 'react';
import { User, UserRole } from '../../types';
import { navLinks } from '../../data/navigation';
import Sidebar from './Sidebar';
import Header from './Header';
import SuperAdminDashboard from '../../dashboards/SuperAdminDashboard';
import AdminDashboard from '../../dashboards/AdminDashboard';
import ConsumerDashboard from '../../dashboards/ConsumerDashboard';
import BillingDashboard from '../../dashboards/BillingDashboard';
import FieldEngineerDashboard from '../../dashboards/FieldEngineerDashboard';
import WorkOrdersPage from '../../dashboards/WorkOrdersPage';
import DeviceManagementPage from '../../dashboards/DeviceManagementPage';
import FieldReportsPage from '../../dashboards/FieldReportsPage';
import SchedulePage from '../../dashboards/SchedulePage';
import LocationManagementPage from '../../dashboards/LocationManagementPage';
import MeterManagementPage from '../../dashboards/MeterManagementPage';
import UserManagementPage from '../../dashboards/UserManagementPage';
import GenericDashboard from '../../dashboards/GenericDashboard';
import Card from '../ui/Card';
import BillingManagementPage from '../../dashboards/BillingManagementPage';
import TariffManagementPage from '../../dashboards/TariffManagementPage';
import PaymentManagementPage from '../../dashboards/PaymentManagementPage';
import SettingsPage from '../../dashboards/SettingsPage';
import UsageAnalyticsPage from '../../dashboards/UsageAnalyticsPage';
import BillsAndPaymentsPage from '../../dashboards/BillsAndPaymentsPage';
import PaymentHistoryPage from '../../dashboards/PaymentHistoryPage';


interface DashboardLayoutProps {
    user: User;
    onLogout: () => void;
}

const DashboardLayout = ({ user, onLogout }: DashboardLayoutProps) => {
    const getInitialPage = (role: UserRole) => {
        const links = navLinks[role];
        return links && links.length > 0 ? links[0].name : 'Dashboard';
    };

    const [activePage, setActivePage] = useState(() => getInitialPage(user.role as UserRole));
    
    const renderContent = () => {
        const overviewPage = getInitialPage(user.role as UserRole);

        // Render overview dashboards
        if (activePage === overviewPage) {
            switch(user.role) {
                case 'Super Admin': return <SuperAdminDashboard />;
                case 'Admin': return <AdminDashboard />;
                case 'Consumer': return <ConsumerDashboard />;
                case 'Billing': return <BillingDashboard />;
                case 'Field Engineer': return <FieldEngineerDashboard />;
                default: return <GenericDashboard role={user.role} />;
            }
        }

        // Render role-specific sub-pages
        if (user.role === 'Super Admin' || user.role === 'Admin') {
            if (activePage === 'User Management') {
                return <UserManagementPage />;
            }
        }
        
        if (user.role === 'Admin') {
            if (activePage === 'Meter Management') {
                return <MeterManagementPage />;
            }
        }
        
        if (user.role === 'Field Engineer') {
            switch (activePage) {
                case 'Work Orders':
                    return <WorkOrdersPage />;
                case 'Device Management':
                    return <DeviceManagementPage />;
                case 'Field Reports':
                    return <FieldReportsPage />;
                case 'Schedule':
                    return <SchedulePage />;
                case 'Locations':
                    return <LocationManagementPage />;
            }
        }

        if (user.role === 'Billing') {
            switch (activePage) {
                case 'Billing Management':
                    return <BillingManagementPage />;
                case 'Tariff Management':
                    return <TariffManagementPage />;
                case 'Payments':
                    return <PaymentManagementPage />;
                case 'Settings':
                    return <SettingsPage />;
            }
        }

        if (user.role === 'Consumer') {
            switch (activePage) {
                case 'Usage Analytics':
                    return <UsageAnalyticsPage />;
                case 'Bills':
                    return <BillsAndPaymentsPage />;
                case 'Payments':
                    return <PaymentHistoryPage />;
            }
        }


        // Fallback for other pages under construction
        return <Card title={activePage}><p>This is the {activePage} page. Content is under construction.</p></Card>;
    };


    return (
        <div style={{ display: 'flex' }}>
            <Sidebar userRole={user.role as UserRole} onLogout={onLogout} activePage={activePage} setActivePage={setActivePage} />
            <main style={{ marginLeft: '260px', flexGrow: 1, padding: '24px', width: 'calc(100% - 260px)' }}>
                <Header user={user} pageTitle={activePage} />
                <div style={{ marginTop: '24px' }}>
                   {renderContent()}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;