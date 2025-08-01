export const userCredentials = {
  'superadmin@martex.com': { password: 'password123', role: 'Super Admin', name: 'Super Admin', branch: 'Lalitpur Branch', title: 'Super Administrator' },
  'admin@martex.com': { password: 'password123', role: 'Admin', name: 'Admin User', branch: 'Lalitpur Branch', title: 'Administrator' },
  'billing@martex.com': { password: 'password123', role: 'Billing', name: 'Billing Staff', branch: 'Lalitpur Branch', title: 'Billing Manager' },
  'engineer@martex.com': { password: 'password123', role: 'Field Engineer', name: 'Field Engineer', branch: 'Lalitpur Branch', title: 'Field Engineer' },
  'consumer@martex.com': { password: 'password123', role: 'Consumer', name: 'Alice Wonder', branch: 'Lalitpur Branch', title: 'Customer' },
};

export const DUMMY_DATA = {
    superAdminDashboard: {
        stats: [
            { title: 'Total Users', value: '1247', change: '12% this month', changeUp: true, icon: 'users', color: '#E0F2FE', iconColor: '#0EA5E9' },
            { title: 'Active Users', value: '1156', change: '8% this month', changeUp: true, icon: 'activity', color: '#E0FDF4', iconColor: '#10B981' },
            { title: 'Total Meters', value: '1380', change: '5% this month', changeUp: true, icon: 'database', color: '#EEF2FF', iconColor: '#6366F1' },
            { title: 'Online Meters', value: '1298', change: '94% uptime', changeUp: null, icon: 'onlineMeters', color: '#F0FDFA', iconColor: '#14B8A6' },
            { title: 'Pending Approvals', value: '23', change: 'Requires attention', changeUp: false, icon: 'alert', color: '#FEFCE8', iconColor: '#F59E0B' },
            { title: 'System Alerts', value: '5', change: 'Active', changeUp: false, icon: 'alert', color: '#FEF2F2', iconColor: '#EF4444' }
        ],
        monthlyTrend: [
            { name: 'Oct', value: 180000 },
            { name: 'Nov', value: 175000 },
            { name: 'Dec', value: 195000 },
            { name: 'Jan', value: 188000 },
            { name: 'Feb', value: 215000 },
        ],
        paymentAnalysis: [
            { name: 'Completed', value: 63, color: '#0D6EFD' },
            { name: 'Overdue', value: 25, color: '#EF4444' },
            { name: 'Pending', value: 12, color: '#E0E0E0' }
        ]
    },
    userManagementPage: {
        stats: [
            { title: 'Total Users', value: '8', icon: 'users' },
            { title: 'Active Users', value: '7', icon: 'check' },
            { title: 'Admins', value: '3', icon: 'admins' },
            { title: 'Engineers', value: '2', icon: 'wrench' },
        ],
        users: [
            { id: 'U001', name: 'Saran Kumar', email: 'saran@neabilling.com', phone: '+977-9841234568', role: 'Billing Staff', branch: 'Kathmandu', status: 'Active', lastActive: '5hrs ago', avatarInitials: 'SK' },
            { id: 'U002', name: 'Sandesh Bajracharya', email: 'sandesh@neabilling.com', phone: '+977-9841234569', role: 'Field Engineer', branch: 'Bhaktapur', status: 'Active', lastActive: '1hr ago', avatarInitials: 'SB' },
            { id: 'U003', name: 'Subin Sedhai', email: 'subin@neabilling.com', phone: '+977-9841234570', role: 'Admin', branch: 'Pokhara', status: 'Inactive', lastActive: '2 days ago', avatarInitials: 'SS' },
            { id: 'U004', name: 'Priya Sharma', email: 'priya@neabilling.com', phone: '+977-9841234571', role: 'Billing Staff', branch: 'Lalitpur', status: 'Active', lastActive: '30min ago', avatarInitials: 'PS' },
            { id: 'U005', name: 'Rajesh Thapa', email: 'rajesh@neabilling.com', phone: '+977-9841234572', role: 'Field Engineer', branch: 'Dharan', status: 'Active', lastActive: '3hrs ago', avatarInitials: 'RT' },
            { id: 'U006', name: 'Anita Gurung', email: 'anita@neabilling.com', phone: '+977-9841234573', role: 'Consumer', branch: 'Kathmandu', status: 'Active', lastActive: '1hr ago', avatarInitials: 'AG' },
            { id: 'U007', name: 'Bikash Shrestha', email: 'bikash@neabilling.com', phone: '+977-9841234574', role: 'Admin', branch: 'Pokhara', status: 'Active', lastActive: '4hrs ago', avatarInitials: 'BS' },
            { id: 'U008', name: 'Super Admin', email: 'superadmin@martex.com', phone: '+977-9800000000', role: 'Super Admin', branch: 'Lalitpur Branch', status: 'Active', lastActive: 'now', avatarInitials: 'SA' }
        ]
    },
    billingDashboard: {
        stats: [
            { title: 'Users', value: '45', icon: 'users', color: '#E0F2FE', iconColor: '#0EA5E9' },
            { title: 'Total Payments', value: 'Rs. 200,000', icon: 'dollar', color: '#E0FDF4', iconColor: '#10B981' },
            { title: 'Active users', value: '22', icon: 'activity', color: '#EEF2FF', iconColor: '#A78BFA' },
        ],
        monthlyTrend: [
            { name: 'Oct', value: 180000 },
            { name: 'Nov', value: 175000 },
            { name: 'Dec', value: 195000 },
            { name: 'Jan', value: 188000 },
            { name: 'Feb', value: 215000 },
        ],
        paymentAnalysis: [
            { name: 'Paid', value: 63, color: '#0D6EFD' },
            { name: 'On Time', value: 25, color: '#10B981' },
            { name: 'Overdue', value: 12, color: '#F59E0B' }
        ]
    },
    billingManagementPage: {
        bills: [
            { id: 'EB001234', customerName: 'John Doe', customerCode: 'C001', meterId: 'M12345', period: 'June 2025', usage: 245, amount: 2450, dueDate: '2025-08-15', status: 'Pending' },
            { id: 'EB001235', customerName: 'Jane Smith', customerCode: 'C002', meterId: 'M12346', period: 'June 2025', usage: 189, amount: 1890, dueDate: '2025-08-12', status: 'Paid' },
            { id: 'EB001236', customerName: 'Mike Johnson', customerCode: 'C003', meterId: 'M12347', period: 'June 2025', usage: 320, amount: 3200, dueDate: '2025-08-10', status: 'Overdue' },
        ]
    },
    paymentManagementPage: {
        stats: [
            { title: 'Total Collected', value: '₹24.5L', change: '+12.5% from last month', changeUp: true, icon: 'dollar' },
            { title: 'Today\'s Collection', value: '₹90K', change: '+8.2% from yesterday', changeUp: true, icon: 'calendar' },
            { title: 'Pending Amount', value: '₹125K', change: '+2.1% from last week', changeUp: true, icon: 'clock' },
            { title: 'Success Rate', value: '94.2%', change: '+1.2% from last month', changeUp: true, icon: 'activity' },
        ],
        dailyCollections: [
            { name: 'Mon', value: 90000 },
            { name: 'Tue', value: 95000 },
            { name: 'Wed', value: 82000 },
            { name: 'Thu', value: 110000 },
            { name: 'Fri', value: 92000 },
            { name: 'Sat', value: 65000 },
            { name: 'Sun', value: 48000 },
        ],
        paymentMethods: [
            { name: 'UPI', value: 45, color: '#0D6EFD' },
            { name: 'Net Banking', value: 30, color: '#198754' },
            { name: 'Credit Card', value: 15, color: '#F59E0B' },
            { name: 'Cash', value: 10, color: '#DC3545' },
        ],
        payments: [
            { id: 'PAY001234', billId: 'EB001235', customer: 'Jane Smith', amount: 1890, method: 'UPI', date: '2025-07-15', status: 'Completed' },
            { id: 'PAY001235', billId: 'EB001238', customer: 'David Brown', amount: 2100, method: 'Net Banking', date: '2025-07-16', status: 'Completed' },
            { id: 'PAY001236', billId: 'EB001240', customer: 'Sarah Wilson', amount: 1650, method: 'Credit Card', date: '2025-07-17', status: 'Pending' },
            { id: 'PAY001237', billId: 'EB001241', customer: 'Mike Johnson', amount: 3200, method: 'UPI', date: '2025-07-18', status: 'Failed' },
        ]
    },
    tariffManagementPage: {
        stats: [
            { title: 'Active Tariffs', value: '7', change: '+2 this month', changeUp: true, icon: 'settings', bgColor: '#E0F2FE', iconColor: '#0EA5E9' },
            { title: 'Avg. Domestic Rate', value: '₹5.45', change: '+0.15 from last month', changeUp: true, icon: 'dollar', bgColor: '#E0FDF4', iconColor: '#10B981' },
            { title: 'Revenue Impact', value: '₹712K', change: '+8.2% this month', changeUp: true, icon: 'activity', bgColor: '#FEF2F2', iconColor: '#EF4444' },
            { title: 'Last Updated', value: 'Jun 15', subtitle: '2 weeks ago', icon: 'calendar', bgColor: '#FEFCE8', iconColor: '#F59E0B' }
        ],
        categoryUsage: [
            { name: 'Domestic 101-200', value: 45 },
            { name: 'Domestic 201-300', value: 30 },
            { name: 'Domestic 300+', value: 18 },
            { name: 'Industrial', value: 12 },
        ],
        rateTrends: [
            { name: 'Jan', domestic: 4.2, commercial: 7.3, industrial: 6.4 },
            { name: 'Feb', domestic: 4.2, commercial: 7.4, industrial: 6.4 },
            { name: 'Mar', domestic: 4.3, commercial: 7.5, industrial: 6.5 },
            { name: 'Apr', domestic: 4.3, commercial: 7.6, industrial: 6.5 },
            { name: 'May', domestic: 4.4, commercial: 7.7, industrial: 6.6 },
            { name: 'Jun', domestic: 4.5, commercial: 7.8, industrial: 6.6 },
        ],
        currentTariff: {
            totalActive: 7,
            structure: [
                { category: 'Domestic', usage: '0 - 100', rate: 3.5, fixedCharge: 50, status: 'Active' },
                { category: 'Domestic', usage: '101 - 200', rate: 4.5, fixedCharge: 50, status: 'Active' },
                { category: 'Domestic', usage: '201 - 300', rate: 6.0, fixedCharge: 50, status: 'Active' },
                { category: 'Domestic', usage: '301 - ∞', rate: 8.0, fixedCharge: 50, status: 'Active' },
                { category: 'Commercial', usage: '0 - 500', rate: 7.5, fixedCharge: 200, status: 'Active' },
                { category: 'Commercial', usage: '501 - ∞', rate: 9.0, fixedCharge: 200, status: 'Active' },
                { category: 'Industrial', usage: '0 - ∞', rate: 6.5, fixedCharge: 500, status: 'Active' },
            ],
        },
        revenueDistribution: [
            { name: 'Domestic', value: 70, amount: '₹498K', color: '#0D6EFD' },
            { name: 'Commercial', value: 20, amount: '₹142K', color: '#198754' },
            { name: 'Industrial', value: 10, amount: '₹71K', color: '#F59E0B' },
        ],
        rateComparison: {
            lowest: '₹3.5/kWh',
            highest: '₹9.0/kWh',
            average: '₹5.8/kWh',
            variance: '157%',
        },
        monthlyChanges: {
            adjustments: '+3',
            newCategories: '+1',
            revenueImpact: '+8.2%',
            nextReview: 'Aug 15',
        }
    },
    billingSettingsPage: {
        general: {
            companyName: 'EB Billing Corporation',
            contactEmail: 'billing@ebcorp.com',
            contactPhone: '+91 98765 43210',
            taxId: 'GST123456789',
            currency: 'Indian Rupee (₹)',
            timezone: 'Asia/Kolkata (IST)',
            companyAddress: '123 Power Street, Electric City, EC 12345'
        },
        billing: {
            cycle: 'Monthly',
            dueDate: 15,
            lateFeePercentage: 2.5,
            gracePeriod: 7,
            minBillAmount: 50,
            roundingMethod: 'Nearest Rupee',
            autoGenerateBills: true,
            sendPaymentReminders: true,
        },
        tariff: {
            domesticRate: 5.45,
            commercialRate: 7.8,
            industrialRate: 9.2,
            fixedCharge: 25,
            meterRent: 15,
            peakHourMultiplier: 1.5,
            subsidyApplicable: true,
        },
        notifications: {
            email: true,
            sms: true,
            push: false,
            billGenerated: true,
            paymentReceived: true,
            paymentOverdue: true,
            systemAlerts: true,
            maintenanceUpdates: false,
        },
        payment: {
            gateway: 'Razorpay',
            feePercentage: 2,
            acceptedMethods: {
                upi: true,
                netBanking: true,
                creditCard: true,
                debitCard: false,
                cash: true
            }
        },
        security: {
            sessionTimeout: 30,
            passwordExpiry: 90,
            maxLoginAttempts: 3,
            backupFrequency: 'Daily',
            twoFactorAuth: true,
            ipWhitelist: false,
            auditLogging: true,
            dataEncryption: true,
            apiKey: 'sk_live_********************'
        }
    },
    meterManagementPage: {
        stats: [
            { title: 'Total Meters', value: '8', subtitle: 'All registered meters', icon: 'activity' },
            { title: 'Online Meters', value: '5', subtitle: '62.5% operational', icon: 'check' },
            { title: 'Issues Detected', value: '2', subtitle: 'Requires attention', icon: 'alert' },
            { title: 'Avg Consumption', value: '51.4', subtitle: 'kWh this month', icon: 'lightning' },
        ],
        meterStatus: [
            { name: 'Online', value: 5, color: '#198754' },
            { name: 'Offline', value: 1, color: '#DC3545' },
            { name: 'Warning', value: 1, color: '#F59E0B' },
            { name: 'Maintenance', value: 1, color: '#6C757D' },
        ],
        locationDistribution: [
            { name: 'Lalitpur', online: 2, issues: 0 },
            { name: 'Pokhara', online: 1, issues: 1 },
            { name: 'Bhaktapur', online: 1, issues: 1 },
            { name: 'Dharan', online: 1, issues: 0 },
        ],
        batteryLevels: {
            totalSmartMeters: 7,
            levels: [
                { range: '80-100%', count: 3 },
                { range: '60-79%', count: 1 },
                { range: '40-59%', count: 1 },
                { range: '20-39%', count: 1 },
                { range: '0-19%', count: 1 },
            ]
        },
        consumptionTrends: [
            { name: 'Jul', value: 45 }, { name: 'Aug', value: 42 },
            { name: 'Sep', value: 48 }, { name: 'Oct', value: 46 },
            { name: 'Nov', value: 50 }, { name: 'Dec', value: 49 },
            { name: 'Jan', value: 52 },
        ],
        meters: [
            { id: 'SM001', type: 'Smart Meter', location: 'Lalitpur Zone A', customer: 'Ram Sharma', customerLocation: 'Lalitpur-12, Baneshowr', status: 'Online', battery: 85, signal: 92, consumption: '47.3 kWh', currentReading: '1245.5', prevReading: '1198.2', lastReading: '2024-01-15 14:30', tariff: 'Resid' },
            { id: 'SM002', type: 'Smart Meter', location: 'Kathmandu Zone B', customer: 'Sita Poudel', customerLocation: 'Kathmandu-12, Baneshowr', status: 'Online', battery: 88, signal: 92, consumption: '67.4 kWh', currentReading: '2156.8', prevReading: '2089.4', lastReading: '2024-01-15 14:25', tariff: 'Resid' },
            { id: 'SM003', type: 'Smart Meter', location: 'Pokhara Zone C', customer: 'Hari Thapa', customerLocation: 'Pokhara-8, Lakeside', status: 'Offline', battery: 15, signal: 0, consumption: '42.2 kWh', currentReading: '987.3', prevReading: '945.1', lastReading: '2024-01-14 18:20', tariff: 'Resid' },
            { id: 'SM004', type: 'Smart Meter', location: 'Lalitpur Zone B', customer: 'Maya Gurung', customerLocation: 'Lalitpur-3, Patan Dhoka', status: 'Online', battery: 78, signal: 95, consumption: '55.4 kWh', currentReading: '1678.9', prevReading: '1623.5', lastReading: '2024-01-15 14:32', tariff: 'Comm' },
            { id: 'SM005', type: 'Smart Meter', location: 'Pokhara Zone A', customer: 'Binod Rai', customerLocation: 'Pokhara-15, Bagar', status: 'Maintenance', battery: 45, signal: 78, consumption: '56.4 kWh', currentReading: '2295.4', prevReading: '2239.0', lastReading: '2024-01-15 10:15', tariff: 'Comm' },
            { id: 'SM006', type: 'Smart Meter', location: 'Bhaktapur Zone A', customer: 'Sunita Shrestha', customerLocation: 'Bhaktapur-4, Durbar Square', status: 'Warning', battery: 25, signal: 65, consumption: '65.2 kWh', currentReading: '1456.2', prevReading: '1391.0', lastReading: '2024-01-15 13:45', tariff: 'Resid' },
            { id: 'D007', type: 'Digital Meter', location: 'Kathmandu Zone A', customer: 'Rajesh Maharjan', customerLocation: 'Kathmandu-10, Balaju', status: 'Online', battery: null, signal: null, consumption: '54.6 kWh', currentReading: '1789.4', prevReading: '1734.8', lastReading: '2024-01-15 14:20', tariff: 'Indr' },
            { id: 'SM008', type: 'Smart Meter', location: 'Dharan Zone A', customer: 'Kamala Tamang', customerLocation: 'Dharan-12, Bhanu Chowk', status: 'Online', battery: 89, signal: 82, consumption: '42.3 kWh', currentReading: '876.5', prevReading: '834.2', lastReading: '2024-01-15 14:28', tariff: 'Resid' },
        ]
    },
    fieldEngineerDashboard: {
        stats: [
            { title: 'Total Work Orders', value: '45', change: '+5 this week', changeColor: 'var(--success-color)', icon: 'workOrders' },
            { title: 'Pending Orders', value: '18', change: 'Requires attention', changeColor: 'var(--warning-color)', icon: 'pending' },
            { title: 'In Progress', value: '12', change: 'Active work', changeColor: 'var(--primary-color)', icon: 'inProgress' },
            { title: 'Completed Today', value: '8', change: 'Great progress', changeColor: 'var(--success-color)', icon: 'completed' },
            { title: 'Devices Online', value: '1298', change: '98.8% uptime', changeColor: 'var(--success-color)', icon: 'onlineMeters' },
            { title: 'Devices Offline', value: '15', change: 'Needs attention', changeColor: 'var(--error-color)', icon: 'offline' },
            { title: 'Maintenance Due', value: '23', change: 'Schedule soon', changeColor: 'var(--warning-color)', icon: 'maintenance' },
            { title: 'Emergency Alerts', value: '3', change: 'Immediate action', changeColor: 'var(--error-color)', icon: 'alert' }
        ],
        workOrders: [
            { id: 'WO001', type: 'Meter Installation', location: 'Sector 1, Block A', customer: 'John Doe', priority: 'High', status: 'In Progress', dueDate: '2025-08-01' },
            { id: 'WO002', type: 'Meter Repair', location: 'Sector 2, Block B', customer: 'Jane Smith', priority: 'Medium', status: 'Pending', dueDate: '2025-08-02' },
            { id: 'WO003', type: 'Line Maintenance', location: 'Sector 1, Block C', customer: 'Mike Johnson', priority: 'Low', status: 'Completed', dueDate: '2025-07-30' },
            { id: 'WO004', type: 'Meter Reading', location: 'Sector 3, Block A', customer: 'Sarah Wilson', priority: 'Medium', status: 'In Progress', dueDate: '2025-08-01' },
            { id: 'WO005', type: 'Fault Investigation', location: 'Sector 2, Block D', customer: 'David Brown', priority: 'High', status: 'Pending', dueDate: '2025-08-01' }
        ],
        deviceManagement: [
            { id: 'D001', type: 'Smart Meter', model: 'SM-2024', location: 'Sector 1, Block A', status: 'Online', battery: 85, nextMaintenance: '2025-09-15' },
            { id: 'D002', type: 'Transformer', model: 'TR-500KVA', location: 'Sector 2, Block B', status: 'Online', battery: null, nextMaintenance: '2025-08-20' },
            { id: 'D003', type: 'Smart Meter', model: 'SM-2024', location: 'Sector 1, Block C', status: 'Offline', battery: 15, nextMaintenance: '2025-10-01' },
            { id: 'D004', type: 'Distribution Panel', model: 'DP-100A', location: 'Sector 3, Block A', status: 'Warning', battery: null, nextMaintenance: '2025-09-10' },
            { id: 'D005', type: 'Smart Meter', model: 'SM-2024', location: 'Sector 2, Block D', status: 'Online', battery: 92, nextMaintenance: '2025-10-05' }
        ],
        todaySchedule: [
            { title: 'Emergency Repair', location: 'Sector 2, Block A - 9:00 AM', priority: 'high' },
            { title: 'Meter Installation', location: 'Sector 1, Block C - 11:00 AM', priority: 'medium' },
            { title: 'Routine Maintenance', location: 'Sector 3, Block B - 2:00 PM', priority: 'low' }
        ],
        equipmentStatus: [
            { name: 'Smart Meters', status: '98.5% Online' },
            { name: 'Transformers', status: '100% Online' },
            { name: 'Distribution Panels', status: '95.2% Online' },
            { name: 'Communication Modules', status: '97.8% Online' }
        ],
        quickTools: [
            { title: 'Field Report', description: 'Generate field work report' },
            { title: 'Device Diagnostics', description: 'Run device health check' },
            { title: 'Maintenance Schedule', description: 'View upcoming maintenance' }
        ]
    },
    workOrdersPage: {
        stats: [
            { title: 'Total Orders', value: '6', subtitle: 'Active work orders', icon: 'wrench' },
            { title: 'In Progress', value: '2', subtitle: 'Currently active', icon: 'clock' },
            { title: 'Pending', value: '2', subtitle: 'Awaiting assignment', icon: 'alert' },
            { title: 'Completed Today', value: '1', subtitle: 'Finished work orders', icon: 'check' }
        ],
        statusDistribution: [
            { name: 'Pending', value: 2, color: '#F59E0B' },
            { name: 'Assigned', value: 1, color: '#0D6EFD' },
            { name: 'In Progress', value: 2, color: '#6366F1' },
            { name: 'Completed', value: 1, color: '#198754' }
        ],
        priorityLevels: [
            { name: 'Critical', value: 1 },
            { name: 'High', value: 2 },
            { name: 'Medium', value: 2 },
            { name: 'Low', value: 1 }
        ],
        dailyTrends: [
            { date: '2024-01-11', created: 3, completed: 1 },
            { date: '2024-01-12', created: 5, completed: 3 },
            { date: '2024-01-13', created: 2, completed: 2 },
            { date: '2024-01-14', created: 4, completed: 5 },
            { date: '2024-01-15', created: 6, completed: 4 }
        ],
        workOrders: [
            { id: 'WO001', type: 'Meter Installation', customer: 'Ram Sharma', location: 'Pulchowk, Lalitpur', priority: 'High', status: 'In Progress', assignedTo: 'Rajesh Kumar', dueDate: '2024-01-1' },
            { id: 'WO002', type: 'Maintenance', customer: 'Sita Poudel', location: 'Thamel, Kathmandu', priority: 'Medium', status: 'Pending', assignedTo: 'Suresh Thapa', dueDate: '2024-01-1' },
            { id: 'WO003', type: 'Emergency Repair', customer: 'Hari Thapa', location: 'Lakeside, Pokhara', priority: 'Critical', status: 'Assigned', assignedTo: 'Binod Rai', dueDate: '2024-01-1' },
            { id: 'WO004', type: 'Inspection', customer: 'Maya Gurung', location: 'Durbar Square, Bhaktapur', priority: 'Low', status: 'Completed', assignedTo: 'Rajesh Kumar', dueDate: '2024-01-1' },
            { id: 'WO005', type: 'Meter Reading', customer: 'Dipak Shrestha', location: 'Industrial Area, Dharan', priority: 'Medium', status: 'In Progress', assignedTo: 'Suresh Thapa', dueDate: '2024-01-1' },
            { id: 'WO006', type: 'Installation', customer: 'Anita Tamang', location: 'Jawalekhel, Lalitpur', priority: 'High', status: 'Pending', assignedTo: 'Binod Rai', dueDate: '2024-01-1' }
        ]
    },
    deviceManagementPage: {
        stats: [
            { title: 'Total Devices', value: '8', subtitle: 'Across all locations', icon: 'activity' },
            { title: 'Online Devices', value: '5', subtitle: '62.5% operational', icon: 'check' },
            { title: 'Needs Attention', value: '3', subtitle: 'Offline/Warning/Maintenance', icon: 'alert' },
            { title: 'Avg Battery', value: '64%', subtitle: 'Smart meters only', icon: 'battery' }
        ],
        deviceStatus: [
            { name: 'Online', value: 5, color: '#198754' },
            { name: 'Offline', value: 1, color: '#DC3545' },
            { name: 'Warning', value: 1, color: '#F59E0B' },
            { name: 'Maintenance', value: 1, color: '#6C757D' }
        ],
        deviceTypes: [
            { name: 'Smart Meters', value: 5, color: '#0D6EFD' },
            { name: 'Transformers', value: 2, color: '#0D6EFD' },
            { name: 'Distribution Panels', value: 1, color: '#0D6EFD' }
        ],
        batteryLevelTrends: [
            { time: '00:00', level: 90 },
            { time: '08:00', level: 85 },
            { time: '16:00', level: 82 },
            { time: '24:00', level: 75 }
        ],
        signalStrength: [
            { name: 'Lalitpur', strength: 92 },
            { name: 'Bhaktapur', strength: 98 },
            { name: 'Dharan', strength: 78 }
        ],
        maintenanceSchedule: [
            { date: '2024-01-18', value: 1 },
            { date: '2024-01-20', value: 1 },
            { date: '2024-01-25', value: 1 },
            { date: '2024-02-20', value: 1 },
            { date: '2024-02-28', value: 1.5 },
            { date: '2024-03-15', value: 2 }
        ],
        devices: [
            { id: 'SM001', type: 'Smart Meter', model: 'SM-2024-Pro', location: 'Lalitpur Zone A', subLocation: 'Ram Sharma', status: 'Online', battery: null },
            { id: 'SM002', type: 'Smart Meter', model: 'SM-2024-Basic', location: 'Kathmandu Zone B', subLocation: 'Sita Poudel', status: 'Online', battery: null },
            { id: 'TR001', type: 'Transformer', model: 'TR-500KVA', location: 'Bhaktapur Substation', subLocation: '', status: 'Online', battery: 'N/A' },
            { id: 'SM003', type: 'Smart Meter', model: 'SM-2023-Pro', location: 'Pokhara Zone C', subLocation: 'Hari Thapa', status: 'Offline', battery: null },
            { id: 'DP001', type: 'Distribution Panel', model: 'DP-Industrial-100A', location: 'Dharan Industrial Zone', subLocation: '', status: 'Warning', battery: 'N/A' },
            { id: 'SM004', type: 'Smart Meter', model: 'SM-2024-Pro', location: 'Lalitpur Zone B', subLocation: 'Maya Gurung', status: 'Online', battery: null },
            { id: 'TR002', type: 'Transformer', model: 'TR-250KVA', location: 'Kathmandu Main Substation', subLocation: '', status: 'Online', battery: 'N/A' },
            { id: 'SM005', type: 'Smart Meter', model: 'SM-2023-Basic', location: 'Pokhara Zone A', subLocation: 'Binod Rai', status: 'Maintenance', battery: null },
        ]
    },
    fieldReportsPage: {
        stats: [
            { title: 'Total Reports', value: '156', change: '+12 this month', changeUp: true, icon: 'reports', bgColor: '#E9F7FE', iconColor: '#03A9F4' },
            { title: 'Completed', value: '142', subtitle: '91.0% completion rate', icon: 'check', bgColor: '#E8F5E9', iconColor: '#4CAF50' },
            { title: 'In Progress', value: '6', subtitle: 'Active work orders', icon: 'inProgress', bgColor: '#E8EAF6', iconColor: '#3F51B5' },
            { title: 'Pending', value: '8', subtitle: 'Awaiting action', icon: 'alert', bgColor: '#FFF3E0', iconColor: '#FF9800' },
            { title: 'Avg. Time', value: '3.2h', change: '-0.3h improvement', changeUp: true, icon: 'clock', bgColor: '#E0F2F1', iconColor: '#009688' },
            { title: 'Satisfaction', value: '4.6/5', change: '+0.2 this month', changeUp: true, icon: 'satisfaction', bgColor: '#F3E5F5', iconColor: '#9C27B0' },
        ],
        reportTrends: [
            { month: 'Jan', reports: 45, satisfaction: 4.2 },
            { month: 'Feb', reports: 38, satisfaction: 4.4 },
            { month: 'Mar', reports: 52, satisfaction: 4.5 },
            { month: 'Apr', reports: 48, satisfaction: 4.6 },
            { month: 'May', reports: 55, satisfaction: 4.7 },
            { month: 'Jun', reports: 62, satisfaction: 4.8 },
        ],
        reportTypes: [
            { name: 'Installation', value: 40, color: '#663399' },
            { name: 'Maintenance', value: 30, color: '#FF6347' },
            { name: 'Emergency', value: 15, color: '#4682B4' },
            { name: 'Inspection', value: 10, color: '#32CD32' },
            { name: 'Investigation', value: 5, color: '#FFD700' },
        ],
        recentReports: [
            { id: 'FR001', title: 'Meter Installation - Sector 1', location: 'Sector 1, Block A, House 123', type: 'Installation', engineer: 'John Smith', date: '2025-07-30', status: 'Completed', priority: 'High' },
            { id: 'FR002', title: 'Transformer Maintenance - Zone 2', location: 'Zone 2, Transformer Station T-205', type: 'Maintenance', engineer: 'Sarah Wilson', date: '2025-07-29', status: 'In Progress', priority: 'Medium' },
            { id: 'FR003', title: 'Emergency Repair - Power Outage', location: 'Sector 3, Block C, Distribution Panel', type: 'Emergency', engineer: 'Mike', date: '2025-07-28', status: 'Completed', priority: 'Critical' },
            { id: 'FR004', title: 'Meter Reading Verification', location: 'Sector B, Block 8, Multiple Houses', type: 'Inspection', engineer: 'David Brown', date: '2025-07-27', status: 'Completed', priority: 'Low' },
            { id: 'FR005', title: 'Cable Fault Investigation', location: 'Zone 1, Underground Cable Route', type: 'Investigation', engineer: 'Alex Davis', date: '2025-07-26', status: 'Pending', priority: 'High' },
        ],
        engineerPerformance: [
            { engineer: 'John Smith', reports: 28, avgTime: '2.8h', satisfaction: 4.8, performance: 96 },
            { engineer: 'Sarah Wilson', reports: 25, avgTime: '3.2h', satisfaction: 4.6, performance: 92 },
            { engineer: 'Mike Johnson', reports: 32, avgTime: '2.5h', satisfaction: 4.7, performance: 94 },
            { engineer: 'David Brown', reports: 22, avgTime: '3.8h', satisfaction: 4.5, performance: 90 },
            { engineer: 'Alex Davis', reports: 19, avgTime: '3.5h', satisfaction: 4.4, performance: 88 },
        ],
        quickActions: [
            { title: 'Daily Report', description: 'Generate daily field report summary', icon: 'reports', color: '#E7F5FF', iconColor: '#007BFF' },
            { title: 'Photo Upload', description: 'Upload field work photos', icon: 'camera', color: '#E8F5E9', iconColor: '#28A745' },
            { title: 'Analytics', description: 'View detailed analytics', icon: 'analytics', color: '#F3E5F5', iconColor: '#6F42C1' },
            { title: 'Bulk Import', description: 'Import multiple reports', icon: 'upload', color: '#FFF3E0', iconColor: '#FD7E14' },
        ]
    },
    schedulePage: {
        stats: [
            { title: 'Total Scheduled', value: '45', subtitle: 'This week', icon: 'calendar', bgColor: '#E9F7FE', iconColor: '#03A9F4' },
            { title: 'Today', value: '8', subtitle: 'Scheduled today', icon: 'check', bgColor: '#E8F5E9', iconColor: '#4CAF50' },
            { title: 'In Progress', value: '3', subtitle: 'Active work', icon: 'inProgress', bgColor: '#FFF8E1', iconColor: '#FFB300' },
            { title: 'Completed', value: '32', subtitle: 'This week', icon: 'completed', bgColor: '#E0F2F1', iconColor: '#009688' },
            { title: 'Overdue', value: '2', subtitle: 'Needs attention', icon: 'alert', bgColor: '#FFEBEE', iconColor: '#F44336' },
            { title: 'Utilization', value: '87.5%', subtitle: 'Resource efficiency', icon: 'utilization', bgColor: '#F3E5F5', iconColor: '#9C27B0' },
        ],
        todaySchedule: [
            { title: 'Meter Installation', time: '09:00 - 11:00', location: 'Sector 1, Block A, House 123', status: 'Scheduled', priority: 'High', icon: 'lightning' },
            { title: 'Transformer Maintenance', time: '14:00 - 18:00', location: 'Zone 2, Transformer Station T-205', status: 'In Progress', priority: 'Medium', icon: 'wrench' },
        ],
        upcomingSchedule: [
            { title: 'Emergency Repair', time: 'Fri, Aug 1 - 09:00', engineer: 'Mike Johnson', priority: 'Critical', icon: 'clock' },
            { title: 'Meter Reading', time: 'Fri, Aug 1 - 10:00', engineer: 'David Brown', priority: 'Low', icon: 'clock' },
            { title: 'Cable Fault Investigation', time: 'Sat, Aug 2 - 09:30', engineer: 'Alex Davis', priority: 'High', icon: 'clock' },
        ],
        engineerAvailability: [
            { name: 'John Smith', initials: 'JS', role: 'Installation', available: true },
            { name: 'Sarah Wilson', initials: 'SW', role: 'Maintenance', available: true },
            { name: 'Mike Johnson', initials: 'MJ', role: 'Investigation', available: true },
            { name: 'David Brown', initials: 'DB', role: 'Inspection', available: true },
            { name: 'Alex Davis', initials: 'AD', role: 'Investigation', available: true },
        ],
        allSchedules: [
            { id: 'SCH001', work: 'Meter Installation', duration: '2 hours', engineer: 'John Smith', initials: 'JS', customer: 'Rajesh Kumar', location: 'Sector 1, Block A, House 123', date: 'Thu, Jul 31', time: '09:00 - 11:00', status: 'Scheduled', priority: 'High' },
            { id: 'SCH002', work: 'Transformer Maintenance', duration: '4 hours', engineer: 'Sarah Wilson', initials: 'SW', customer: 'Commercial Complex', location: 'Zone 2, Transformer Station T-205', date: 'Thu, Jul 31', time: '14:00 - 18:00', status: 'In Progress', priority: 'Medium' },
            { id: 'SCH003', work: 'Emergency Repair', duration: '4 hours', engineer: 'Mike Johnson', initials: 'MJ', customer: 'Residential Society', location: 'Sector 3, Block C', date: 'Fri, Aug 1', time: '08:00 - 12:00', status: 'Scheduled', priority: 'Critical' },
            { id: 'SCH004', work: 'Meter Reading', duration: '6 hours', engineer: 'David Brown', initials: 'DB', customer: 'Multiple Customers', location: 'Sector 2, Block B', date: 'Fri, Aug 1', time: '10:00 - 16:00', status: 'Scheduled', priority: 'Low' },
            { id: 'SCH005', work: 'Cable Fault Investigation', duration: '5 hours', engineer: 'Alex Davis', initials: 'AD', customer: 'Municipal Corporation', location: 'Zone 1, Underground Route', date: 'Sat, Aug 2', time: '09:30 - 14:30', status: 'Scheduled', priority: 'High' },
        ],
        quickActions: [
            { title: 'Schedule Work', description: 'Create new work schedule', icon: 'schedule', color: '#E7F5FF', iconColor: '#007BFF' },
            { title: 'Assign Engineer', description: 'Assign work to engineer', icon: 'assignEngineer', color: '#E8F5E9', iconColor: '#28A745' },
            { title: 'Route Optimization', description: 'Optimize travel routes', icon: 'routeOptimization', color: '#F3E5F5', iconColor: '#6F42C1' },
            { title: 'Schedule Report', description: 'Generate schedule report', icon: 'reports', color: '#FFF3E0', iconColor: '#FD7E14' },
        ],
    },
    locationManagementPage: {
        stats: [
            { title: 'Total Locations', value: '156', subtitle: 'Across all zones', icon: 'locations', bgColor: '#E0F2FE', iconColor: '#0EA5E9' },
            { title: 'Online', value: '142', subtitle: '91.0% uptime', icon: 'check', bgColor: '#E0FDF4', iconColor: '#10B981' },
            { title: 'Offline', value: '8', subtitle: 'Needs attention', icon: 'offline', bgColor: '#FEF2F2', iconColor: '#EF4444' },
            { title: 'Warning', value: '6', subtitle: 'Monitor closely', icon: 'alert', bgColor: '#FEFCE8', iconColor: '#F59E0B' },
            { title: 'Total Customers', value: '12,580', subtitle: '+250 this month', icon: 'users', bgColor: '#EEF2FF', iconColor: '#6366F1' },
            { title: 'Smart Meters', value: '94.2%', subtitle: 'Coverage rate', icon: 'smartMeter', bgColor: '#F3E5F5', iconColor: '#9C27B0' },
        ],
        zoneDistribution: [
            { name: 'Zone 1', value: 45 }, { name: 'Zone 2', value: 38 }, { name: 'Zone 3', value: 29 },
            { name: 'Zone 4', value: 25 }, { name: 'Zone 5', value: 19 }
        ],
        locationTypes: [
            { name: 'Residential', value: 60.9, color: '#0D6EFD' },
            { name: 'Commercial', value: 26.9, color: '#198754' },
            { name: 'Industrial', value: 12.2, color: '#6C757D' },
        ],
        serviceLocations: [
            { id: 'LOC001', name: 'Residential Complex A', address: '123 Main Street, Sector 1, Block A', type: 'Residential', zone: 'Zone 1', customers: 150, activeCustomers: 148, powerStatus: 'Online', loadUtilization: 84.0, load: '420 KVA / 500 KVA', engineer: 'John Smith', issues: 2 },
            { id: 'LOC002', name: 'Commercial Plaza B', address: '456 Business Street, Sector 2, Block B', type: 'Commercial', zone: 'Zone 2', customers: 85, activeCustomers: 83, powerStatus: 'Online', loadUtilization: 85.0, load: '850 KVA / 1000 KVA', engineer: 'Sarah Wilson', issues: 0 },
            { id: 'LOC003', name: 'Industrial Area C', address: 'Industrial Zone, Sector 3', type: 'Industrial', zone: 'Zone 3', customers: 25, activeCustomers: 24, powerStatus: 'Warning', loadUtilization: 90.0, load: '1800 KVA / 2000 KVA', engineer: 'Mike Johnson', issues: 5 },
            { id: 'LOC004', name: 'Residential Society D', address: '321 Garden Street, Sector 1, Block D', type: 'Residential', zone: 'Zone 1', customers: 200, activeCustomers: 195, powerStatus: 'Online', loadUtilization: 90.7, load: '680 KVA / 750 KVA', engineer: 'David Brown', issues: 1 },
            { id: 'LOC005', name: 'Shopping Mall E', address: '654 Mall Road, Sector 2, Block E', type: 'Commercial', zone: 'Zone 2', customers: 120, activeCustomers: 118, powerStatus: 'Offline', loadUtilization: 80.0, load: '1200 KVA / 1500 KVA', engineer: 'Alex Davis', issues: 8 },
        ],
        quickActions: [
            { title: 'Add Location', description: 'Register new service location', icon: 'addLocation', color: '#E7F5FF', iconColor: '#007BFF' },
            { title: 'View Map', description: 'Interactive location map', icon: 'viewMap', color: '#E8F5E9', iconColor: '#28A745' },
            { title: 'Route Optimization', description: 'Optimize service routes', icon: 'routeOptimization', color: '#F3E5F5', iconColor: '#6F42C1' },
            { title: 'Coverage Analysis', description: 'Analyze service coverage', icon: 'coverageAnalysis', color: '#FFF3E0', iconColor: '#FD7E14' },
        ],
    },
    consumerDashboard: {
        stats: [
            { title: 'Users', value: '45', icon: 'users', color: '#E0F2FE', iconColor: '#0EA5E9' },
            { title: 'Total Payments', value: 'Rs. 200,000', icon: 'dollar', color: '#E0FDF4', iconColor: '#10B981' },
            { title: 'Active users', value: '22', icon: 'activity', color: '#EEF2FF', iconColor: '#A78BFA' },
        ],
        monthlyTrend: [
            { name: 'Oct', payments: 180000, usage: 170000 },
            { name: 'Nov', payments: 175000, usage: 165000 },
            { name: 'Dec', payments: 195000, usage: 185000 },
            { name: 'Jan', payments: 188000, usage: 178000 },
            { name: 'Feb', payments: 215000, usage: 205000 },
        ],
        paymentAnalysis: [
            { name: 'Paid', value: 63, color: '#0D6EFD' },
            { name: 'On Time', value: 25, color: '#10B981' },
            { name: 'Overdue', value: 12, color: '#F59E0B' }
        ]
    },
    consumerUsageAnalyticsPage: {
        stats: [
            { title: 'Current Month Usage', value: '245 kWh', change: '+12% from last month', changeUp: false, icon: 'lightning' },
            { title: 'Daily Average', value: '8.2 kWh', change: 'Within target range', changeUp: null, icon: 'activity' },
            { title: 'Efficiency Score', value: '85%', change: 'Good efficiency', changeUp: true, icon: 'trendingUp' },
            { title: 'Carbon Footprint', value: '147 kg', change: 'CO₂ equivalent', changeUp: null, icon: 'leaf' },
        ],
        monthlyUsageTrends: [
            { name: 'Jan', usage: 240, baseline: 220 }, { name: 'Feb', usage: 220, baseline: 210 },
            { name: 'Mar', usage: 260, baseline: 230 }, { name: 'Apr', usage: 210, baseline: 225 },
            { name: 'May', usage: 250, baseline: 240 }, { name: 'Jun', usage: 270, baseline: 250 },
            { name: 'Jul', usage: 280, baseline: 260 }, { name: 'Aug', usage: 300, baseline: 270 },
            { name: 'Sep', usage: 260, baseline: 250 }, { name: 'Oct', usage: 230, baseline: 240 },
            { name: 'Nov', usage: 220, baseline: 230 }, { name: 'Dec', usage: 240, baseline: 235 },
        ],
        dailyUsage: Array.from({ length: 15 }, (_, i) => ({ day: i + 1, usage: Math.random() * 4 + 6 })),
        applianceBreakdown: [
            { name: 'Air Conditioning', value: 45, color: '#DC3545' },
            { name: 'Water Heater', value: 25, color: '#F59E0B' },
            { name: 'Lighting', value: 15, color: '#198754' },
            { name: 'Refrigerator', value: 8, color: '#0D6EFD' },
            { name: 'Others', value: 7, color: '#6F42C1' },
        ],
        hourlyPattern: Array.from({ length: 24 }, (_, i) => ({ hour: `${String(i).padStart(2, '0')}`, usage: (Math.sin(i / 3) + 1.2) * (Math.random() * 0.3 + 0.5) })),
        peakComparison: [
            { name: 'Peak Hours (5PM-10PM)', usage: 450 },
            { name: 'Off-Peak Hours (10PM-5AM)', usage: 150 },
            { name: 'Standard Hours (5AM-5PM)', usage: 300 },
        ],
        efficiencyTrend: [
            { name: 'Jan', score: 78 }, { name: 'Feb', score: 82 }, { name: 'Mar', score: 75 },
            { name: 'Apr', score: 88 }, { name: 'May', score: 72 }, { name: 'Jun', score: 80 },
            { name: 'Jul', score: 83 }, { name: 'Aug', score: 85 }, { name: 'Sep', score: 86 },
            { name: 'Oct', score: 89 }, { name: 'Nov', score: 91 }, { name: 'Dec', score: 81 },
        ],
        savingTips: [
            { title: 'AC Optimization', description: 'Set AC to 24°C instead of 22°C to save up to 20% on cooling costs.', potential: '₹400/month', icon: 'snowflake', color: '#E7F5FF' },
            { title: 'LED Lighting', description: 'Replace remaining incandescent bulbs with LED to reduce lighting costs by 75%.', potential: '₹150/month', icon: 'lightbulb', color: '#E8F5E9' },
            { title: 'Off-Peak Usage', description: 'Shift heavy appliance usage to off-peak hours (10PM-6AM) for lower rates.', potential: '₹300/month', icon: 'zapOff', color: '#F3E5F5' },
        ],
    },
    consumerBillsPage: {
        stats: [
            { title: 'Total Bills', value: '6', subtitle: 'All time', icon: 'reports' },
            { title: 'Paid Bills', value: '6', subtitle: '100% payment rate', icon: 'check' },
            { title: 'Total Amount', value: '₹15,150', subtitle: 'All payments', icon: 'database' },
            { title: 'Average Bill', value: '₹2525', subtitle: 'Monthly average', icon: 'calendar' },
        ],
        monthlyBillTrends: [
            { month: 'Jul 2023', amount: 2650, paid: 2650 },
            { month: 'Aug 2023', amount: 3100, paid: 3100 },
            { month: 'Sep 2023', amount: 1950, paid: 1950 },
            { month: 'Oct 2023', amount: 2800, paid: 2800 },
            { month: 'Nov 2023', amount: 2200, paid: 2200 },
            { month: 'Dec 2023', amount: 2450, paid: 2450 },
        ],
        paymentMethods: [
            { name: 'UPI', value: 50, color: '#0D6EFD' },
            { name: 'Net Banking', value: 33, color: '#198754' },
            { name: 'Credit Card', value: 17, color: '#F59E0B' },
        ],
        bills: [
            { id: 'EB001001', period: 'Dec 2023', billDate: '2024-01-01', dueDate: '2024-01-15', units: '245 kWh', amount: '₹2450', status: 'Paid' },
            { id: 'EB001002', period: 'Nov 2023', billDate: '2023-12-01', dueDate: '2023-12-15', units: '220 kWh', amount: '₹2200', status: 'Paid' },
            { id: 'EB001003', period: 'Oct 2023', billDate: '2023-11-01', dueDate: '2023-11-15', units: '280 kWh', amount: '₹2800', status: 'Paid' },
            { id: 'EB001004', period: 'Sep 2023', billDate: '2023-10-01', dueDate: '2023-10-15', units: '195 kWh', amount: '₹1950', status: 'Paid' },
            { id: 'EB001005', period: 'Aug 2023', billDate: '2023-09-01', dueDate: '2023-09-15', units: '310 kWh', amount: '₹3100', status: 'Paid' },
            { id: 'EB001006', period: 'Jul 2023', billDate: '2023-08-01', dueDate: '2023-08-15', units: '265 kWh', amount: '₹2650', status: 'Paid' },
        ]
    },
    consumerPaymentHistoryPage: {
        stats: [
            { title: 'Total Payments', value: '6', subtitle: 'All transactions', icon: 'database' },
            { title: 'Total Amount', value: '₹15,150', subtitle: 'Successfully paid', icon: 'check' },
            { title: 'Processing Fees', value: '₹38', subtitle: 'Total fees paid', icon: 'processingFees' },
            { title: 'Success Rate', value: '100%', subtitle: 'Transaction success', icon: 'successRatePhone' },
        ],
        paymentMethods: [
            { name: 'UPI', value: 3, amount: 7000, color: '#0D6EFD' },
            { name: 'Net Banking', value: 2, amount: 5300, color: '#198754' },
            { name: 'Credit Card', value: 1, amount: 2800, color: '#F59E0B' },
        ],
        monthlyTrends: [
            { name: 'Aug 2023', value: 2650 },
            { name: 'Sep 2023', value: 3100 },
            { name: 'Oct 2023', value: 1950 },
            { name: 'Nov 2023', value: 2800 },
            { name: 'Dec 2023', value: 2200 },
            { name: 'Jan 2024', value: 2450 },
        ],
        providerDistribution: [
            { name: 'PhonePe', value: 2 },
            { name: 'HDFC Bank', value: 2 },
            { name: 'SBI Bank', value: 1 },
            { name: 'Google Pay', value: 1 },
        ],
        payments: [
            { id: 'PAY001', billId: 'EB001001', date: '2024-01-12', method: 'UPI', provider: 'Google Pay', amount: '₹2450', fee: 'Free', status: 'Success' },
            { id: 'PAY002', billId: 'EB001002', date: '2023-12-10', method: 'Net Banking', provider: 'SBI Bank', amount: '₹2200', fee: '₹5', status: 'Success' },
            { id: 'PAY003', billId: 'EB001003', date: '2023-11-08', method: 'Credit Card', provider: 'HDFC Bank', amount: '₹2800', fee: '₹28', status: 'Success' },
            { id: 'PAY004', billId: 'EB001004', date: '2023-10-12', method: 'UPI', provider: 'PhonePe', amount: '₹1950', fee: 'Free', status: 'Success' },
            { id: 'PAY005', billId: 'EB001005', date: '2023-09-14', method: 'Net Banking', provider: 'HDFC Bank', amount: '₹3100', fee: '₹5', status: 'Success' },
            { id: 'PAY006', billId: 'EB001006', date: '2023-08-11', method: 'UPI', provider: 'PhonePe', amount: '₹2650', fee: 'Free', status: 'Success' },
        ]
    },
};