
export type UserRole = 'admin' | 'user';

export interface User {
  name: string;
  user: string;
  pass: string;
  role: UserRole;
}

export type View = 'phone-home' | 'splash' | 'login' | 'register' | 'dashboard' | 'appointments' | 'emergency' | 'settings' | 'records' | 'help';

export interface HealthStats {
  heartRate: number;
  steps: number;
  bloodSugar: number;
}
