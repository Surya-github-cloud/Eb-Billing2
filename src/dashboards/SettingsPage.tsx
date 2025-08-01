import React, { useState } from 'react';
import { DUMMY_DATA } from '../data/mockData';
import { ICONS } from '../data/icons';
import Card from '../components/ui/Card';

const SettingsPage = () => {
    const data = DUMMY_DATA.billingSettingsPage;
    const [activeTab, setActiveTab] = useState('General');
    const [settings, setSettings] = useState(data);

    const handleInputChange = (tab: string, field: string, value: any) => {
        setSettings(prev => {
            const tabKey = tab as keyof typeof prev;
            return {
                ...prev,
                [tabKey]: {
                    ...prev[tabKey],
                    [field]: value
                }
            };
        });
    };

    const handleToggleChange = (tab: string, field: string, value: boolean | string) => {
        setSettings(prev => {
            const tabKey = tab as keyof typeof prev;
            const prevTabSettings = prev[tabKey];
            const fieldKey = field as keyof typeof prevTabSettings;
            // @ts-ignore
            const fieldData = prevTabSettings[fieldKey];

            // Case 1: Nested object toggle (like payment methods)
            if (typeof fieldData === 'object' && fieldData !== null && typeof value === 'string') {
                const nestedKey = value as keyof typeof fieldData;
                const newNestedObject = Object.assign({}, fieldData, {
                    [nestedKey]: !fieldData[nestedKey]
                });

                return {
                    ...prev,
                    [tabKey]: {
                        ...prevTabSettings,
                        [fieldKey]: newNestedObject
                    }
                };
            }
            
            // Case 2: Simple boolean toggle
            return {
                ...prev,
                [tabKey]: {
                    ...prevTabSettings,
                    [fieldKey]: value
                }
            };
        });
    };
    
    const tabs = [
        { name: 'General', icon: 'settings' },
        { name: 'Billing', icon: 'reports' },
        { name: 'Tariff', icon: 'dollar' },
        { name: 'Notifications', icon: 'bell' },
        { name: 'Payment', icon: 'payments' },
        { name: 'Security', icon: 'security' }
    ];

    const inputStyle: React.CSSProperties = {
        width: '100%',
        padding: '12px',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        fontSize: '14px',
        background: 'var(--white-color)',
    };
    const labelStyle: React.CSSProperties = {
        display: 'block',
        marginBottom: '8px',
        fontWeight: 500,
        fontSize: '14px'
    };
    const formRowStyle: React.CSSProperties = {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px',
        marginBottom: '24px'
    };

    const ToggleSwitch = ({ label, description, checked, onChange }: { label: string, description?: string, checked: boolean, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid var(--border-color)'}}>
            <div>
                <p style={{ fontWeight: 500 }}>{label}</p>
                {description && <p style={{ fontSize: '13px', color: 'var(--grey-font-color)' }}>{description}</p>}
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={checked} onChange={onChange} style={{ display: 'none' }} />
                <span style={{
                    position: 'relative',
                    width: '44px',
                    height: '24px',
                    borderRadius: '12px',
                    background: checked ? 'var(--primary-color)' : '#BDBDBD',
                    transition: 'background 0.2s ease',
                }}>
                    <span style={{
                        position: 'absolute',
                        top: '2px',
                        left: checked ? '22px' : '2px',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: 'white',
                        transition: 'left 0.2s ease',
                    }}></span>
                </span>
            </label>
        </div>
    );
    
    const renderContent = () => {
        switch(activeTab) {
            case 'General': return (
                <div>
                    <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Company Name</label>
                            <input style={inputStyle} type="text" value={settings.general.companyName} onChange={e => handleInputChange('general', 'companyName', e.target.value)} />
                        </div>
                        <div>
                            <label style={labelStyle}>Contact Email</label>
                            <input style={inputStyle} type="email" value={settings.general.contactEmail} onChange={e => handleInputChange('general', 'contactEmail', e.target.value)} />
                        </div>
                    </div>
                    <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Contact Phone</label>
                            <input style={inputStyle} type="text" value={settings.general.contactPhone} onChange={e => handleInputChange('general', 'contactPhone', e.target.value)} />
                        </div>
                        <div>
                            <label style={labelStyle}>Tax ID (GST)</label>
                            <input style={inputStyle} type="text" value={settings.general.taxId} onChange={e => handleInputChange('general', 'taxId', e.target.value)} />
                        </div>
                    </div>
                    <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Currency</label>
                            <select style={inputStyle} value={settings.general.currency} onChange={e => handleInputChange('general', 'currency', e.target.value)}>
                                <option>Indian Rupee (₹)</option>
                                <option>US Dollar ($)</option>
                            </select>
                        </div>
                        <div>
                            <label style={labelStyle}>Timezone</label>
                            <select style={inputStyle} value={settings.general.timezone} onChange={e => handleInputChange('general', 'timezone', e.target.value)}>
                                <option>Asia/Kolkata (IST)</option>
                                <option>America/New_York (EST)</option>
                            </select>
                        </div>
                    </div>
                     <div>
                        <label style={labelStyle}>Company Address</label>
                        <textarea style={{...inputStyle, height: '100px', resize: 'vertical'}} value={settings.general.companyAddress} onChange={e => handleInputChange('general', 'companyAddress', e.target.value)} />
                    </div>
                </div>
            );
            case 'Billing': return (
                 <div>
                    <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Billing Cycle</label>
                            <select style={inputStyle} value={settings.billing.cycle} onChange={e => handleInputChange('billing', 'cycle', e.target.value)}>
                                <option>Monthly</option>
                                <option>Quarterly</option>
                            </select>
                        </div>
                        <div>
                            <label style={labelStyle}>Due Date (Days from Bill Date)</label>
                            <input style={inputStyle} type="number" value={settings.billing.dueDate} onChange={e => handleInputChange('billing', 'dueDate', e.target.value)} />
                        </div>
                    </div>
                     <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Late Fee Percentage</label>
                            <input style={inputStyle} type="number" step="0.1" value={settings.billing.lateFeePercentage} onChange={e => handleInputChange('billing', 'lateFeePercentage', e.target.value)} />
                        </div>
                        <div>
                            <label style={labelStyle}>Grace Period (Days)</label>
                            <input style={inputStyle} type="number" value={settings.billing.gracePeriod} onChange={e => handleInputChange('billing', 'gracePeriod', e.target.value)} />
                        </div>
                    </div>
                    <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Minimum Bill Amount</label>
                            <input style={inputStyle} type="number" value={settings.billing.minBillAmount} onChange={e => handleInputChange('billing', 'minBillAmount', e.target.value)} />
                        </div>
                         <div>
                            <label style={labelStyle}>Rounding Method</label>
                            <select style={inputStyle} value={settings.billing.roundingMethod} onChange={e => handleInputChange('billing', 'roundingMethod', e.target.value)}>
                                <option>Nearest Rupee</option>
                                <option>No Rounding</option>
                            </select>
                        </div>
                    </div>
                    <ToggleSwitch label="Auto Generate Bills" description="Automatically generate bills on billing cycle" checked={settings.billing.autoGenerateBills} onChange={(e) => handleToggleChange('billing', 'autoGenerateBills', e.target.checked)} />
                    <ToggleSwitch label="Send Payment Reminders" description="Send automated payment reminders to customers" checked={settings.billing.sendPaymentReminders} onChange={(e) => handleToggleChange('billing', 'sendPaymentReminders', e.target.checked)} />
                </div>
            );
             case 'Tariff': return (
                 <div>
                    <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Domestic Rate (₹/kWh)</label>
                            <input style={inputStyle} type="number" step="0.01" value={settings.tariff.domesticRate} onChange={e => handleInputChange('tariff', 'domesticRate', e.target.value)} />
                        </div>
                         <div>
                            <label style={labelStyle}>Commercial Rate (₹/kWh)</label>
                            <input style={inputStyle} type="number" step="0.01" value={settings.tariff.commercialRate} onChange={e => handleInputChange('tariff', 'commercialRate', e.target.value)} />
                        </div>
                    </div>
                     <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Industrial Rate (₹/kWh)</label>
                            <input style={inputStyle} type="number" step="0.01" value={settings.tariff.industrialRate} onChange={e => handleInputChange('tariff', 'industrialRate', e.target.value)} />
                        </div>
                         <div>
                            <label style={labelStyle}>Fixed Charge (₹/month)</label>
                            <input style={inputStyle} type="number" value={settings.tariff.fixedCharge} onChange={e => handleInputChange('tariff', 'fixedCharge', e.target.value)} />
                        </div>
                    </div>
                     <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Meter Rent (₹/month)</label>
                            <input style={inputStyle} type="number" value={settings.tariff.meterRent} onChange={e => handleInputChange('tariff', 'meterRent', e.target.value)} />
                        </div>
                         <div>
                            <label style={labelStyle}>Peak Hour Multiplier</label>
                            <input style={inputStyle} type="number" step="0.1" value={settings.tariff.peakHourMultiplier} onChange={e => handleInputChange('tariff', 'peakHourMultiplier', e.target.value)} />
                        </div>
                    </div>
                    <ToggleSwitch label="Subsidy Applicable" description="Apply government subsidies to eligible customers" checked={settings.tariff.subsidyApplicable} onChange={(e) => handleToggleChange('tariff', 'subsidyApplicable', e.target.checked)} />
                </div>
            );
            case 'Notifications': return (
                 <div>
                    <ToggleSwitch label="Email Notifications" description="Send notifications via email" checked={settings.notifications.email} onChange={(e) => handleToggleChange('notifications', 'email', e.target.checked)} />
                    <ToggleSwitch label="SMS Notifications" description="Send notifications via SMS" checked={settings.notifications.sms} onChange={(e) => handleToggleChange('notifications', 'sms', e.target.checked)} />
                    <ToggleSwitch label="Push Notifications" description="Send push notifications to mobile app" checked={settings.notifications.push} onChange={(e) => handleToggleChange('notifications', 'push', e.target.checked)} />
                    <ToggleSwitch label="Bill Generated" description="Notify when new bill is generated" checked={settings.notifications.billGenerated} onChange={(e) => handleToggleChange('notifications', 'billGenerated', e.target.checked)} />
                    <ToggleSwitch label="Payment Received" description="Notify when payment is received" checked={settings.notifications.paymentReceived} onChange={(e) => handleToggleChange('notifications', 'paymentReceived', e.target.checked)} />
                    <ToggleSwitch label="Payment Overdue" description="Notify when payment is overdue" checked={settings.notifications.paymentOverdue} onChange={(e) => handleToggleChange('notifications', 'paymentOverdue', e.target.checked)} />
                    <ToggleSwitch label="System Alerts" description="Send system alerts and warnings" checked={settings.notifications.systemAlerts} onChange={(e) => handleToggleChange('notifications', 'systemAlerts', e.target.checked)} />
                    <ToggleSwitch label="Maintenance Updates" description="Send maintenance and update notifications" checked={settings.notifications.maintenanceUpdates} onChange={(e) => handleToggleChange('notifications', 'maintenanceUpdates', e.target.checked)} />
                </div>
            );
            case 'Payment': return (
                 <div>
                    <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Payment Gateway</label>
                            <select style={inputStyle} value={settings.payment.gateway} onChange={e => handleInputChange('payment', 'gateway', e.target.value)}>
                                <option>Razorpay</option>
                                <option>Stripe</option>
                                <option>PayPal</option>
                            </select>
                        </div>
                        <div>
                            <label style={labelStyle}>Gateway Fee Percentage</label>
                            <input style={inputStyle} type="number" step="0.1" value={settings.payment.feePercentage} onChange={e => handleInputChange('payment', 'feePercentage', e.target.value)} />
                        </div>
                    </div>
                     <h4 style={{fontWeight: 600, fontSize: '16px', marginTop: '30px', marginBottom: '10px'}}>Accepted Payment Methods</h4>
                     <ToggleSwitch label="UPI" description="Accept payments via UPI" checked={settings.payment.acceptedMethods.upi} onChange={() => handleToggleChange('payment', 'acceptedMethods', 'upi')} />
                     <ToggleSwitch label="Net Banking" description="Accept payments via Netbanking" checked={settings.payment.acceptedMethods.netBanking} onChange={() => handleToggleChange('payment', 'acceptedMethods', 'netBanking')} />
                     <ToggleSwitch label="Credit Card" description="Accept payments via Credit Card" checked={settings.payment.acceptedMethods.creditCard} onChange={() => handleToggleChange('payment', 'acceptedMethods', 'creditCard')} />
                     <ToggleSwitch label="Debit Card" description="Accept payments via Debit Card" checked={settings.payment.acceptedMethods.debitCard} onChange={() => handleToggleChange('payment', 'acceptedMethods', 'debitCard')} />
                     <ToggleSwitch label="Cash" description="Accept payments via cash" checked={settings.payment.acceptedMethods.cash} onChange={() => handleToggleChange('payment', 'acceptedMethods', 'cash')} />
                </div>
            );
            case 'Security': return (
                 <div>
                    <div style={formRowStyle}>
                        <div>
                            <label style={labelStyle}>Session Timeout (minutes)</label>
                            <input style={inputStyle} type="number" value={settings.security.sessionTimeout} onChange={e => handleInputChange('security', 'sessionTimeout', e.target.value)} />
                        </div>
                        <div>
                            <label style={labelStyle}>Password Expiry (days)</label>
                            <input style={inputStyle} type="number" value={settings.security.passwordExpiry} onChange={e => handleInputChange('security', 'passwordExpiry', e.target.value)} />
                        </div>
                    </div>
                    <div style={formRowStyle}>
                         <div>
                            <label style={labelStyle}>Max Login Attempts</label>
                            <input style={inputStyle} type="number" value={settings.security.maxLoginAttempts} onChange={e => handleInputChange('security', 'maxLoginAttempts', e.target.value)} />
                        </div>
                        <div>
                            <label style={labelStyle}>Backup Frequency</label>
                            <select style={inputStyle} value={settings.security.backupFrequency} onChange={e => handleInputChange('security', 'backupFrequency', e.target.value)}>
                                <option>Daily</option>
                                <option>Weekly</option>
                                <option>Monthly</option>
                            </select>
                        </div>
                    </div>
                    <ToggleSwitch label="Two Factor Auth" description="Enable two-factor authentication for enhanced security" checked={settings.security.twoFactorAuth} onChange={(e) => handleToggleChange('security', 'twoFactorAuth', e.target.checked)} />
                    <ToggleSwitch label="IP Whitelist" description="Restrict access to whitelisted IP addresses only" checked={settings.security.ipWhitelist} onChange={(e) => handleToggleChange('security', 'ipWhitelist', e.target.checked)} />
                    <ToggleSwitch label="Audit Logging" description="Log all user activities for security auditing" checked={settings.security.auditLogging} onChange={(e) => handleToggleChange('security', 'auditLogging', e.target.checked)} />
                    <ToggleSwitch label="Data Encryption" description="Encrypt sensitive data in database" checked={settings.security.dataEncryption} onChange={(e) => handleToggleChange('security', 'dataEncryption', e.target.checked)} />
                    <div style={{background: '#FEFCE8', border: '1px solid #F59E0B', borderRadius: '8px', padding: '20px', marginTop: '20px'}}>
                         <p style={{fontWeight: 600, marginBottom: '10px'}}>API Configuration</p>
                         <p style={{fontSize: '13px', color: 'var(--grey-font-color)', marginBottom: '15px'}}>Configure API keys and webhook endpoints for external integrations</p>
                         <input style={{...inputStyle, background: 'var(--white-color)'}} type="password" value={settings.security.apiKey} readOnly />
                    </div>
                </div>
            );
            default: return null;
        }
    }
    
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
             <Card title="">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <div>
                        <h1 style={{ fontWeight: 600, fontSize: '28px' }}>Billing Settings</h1>
                        <p style={{ color: 'var(--grey-font-color)' }}>Configure system settings and preferences</p>
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button style={{ background: 'var(--white-color)', color: 'var(--font-color)', border: '1px solid var(--border-color)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {ICONS.reset} Reset
                        </button>
                        <button style={{ background: 'var(--primary-color)', color: 'var(--white-color)', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                           {ICONS.save} Save Changes
                        </button>
                    </div>
                </div>

                <div style={{ borderBottom: '1px solid var(--border-color)', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        {tabs.map(tab => (
                            <button
                                key={tab.name}
                                onClick={() => setActiveTab(tab.name)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    padding: '10px 15px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    borderBottom: activeTab === tab.name ? '3px solid var(--primary-color)' : '3px solid transparent',
                                    color: activeTab === tab.name ? 'var(--primary-color)' : 'var(--grey-font-color)',
                                    fontWeight: activeTab === tab.name ? '600' : '500',
                                    fontSize: '15px',
                                    transition: 'all 0.2s ease-in-out'
                                }}>
                                {ICONS[tab.icon]}
                                <span>{tab.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
                
                <div style={{ padding: '10px' }}>
                    {renderContent()}
                </div>
             </Card>
        </div>
    );
};

export default SettingsPage;