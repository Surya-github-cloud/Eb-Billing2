export interface User {
  role: string;
  name: string;
  branch?: string;
  title?: string;
  password?: string;
}

export interface NavLink {
    name: string;
    icon: string;
}

export type UserRole = 'Super Admin' | 'Admin' | 'Billing' | 'Field Engineer' | 'Consumer';
