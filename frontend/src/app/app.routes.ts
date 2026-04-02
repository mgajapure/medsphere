import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./core/layout/shell.component').then((m) => m.ShellComponent),
    canActivate: [authGuard],
    children: [
      { path: 'patients', loadChildren: () => import('./modules/patient/patient.routes').then((m) => m.PATIENT_ROUTES) },
      { path: 'appointments', loadChildren: () => import('./modules/appointment/appointment.routes').then((m) => m.APPOINTMENT_ROUTES) },
      { path: 'opd', loadChildren: () => import('./modules/opd/opd.routes').then((m) => m.OPD_ROUTES) },
      { path: 'ipd', loadChildren: () => import('./modules/ipd/ipd.routes').then((m) => m.IPD_ROUTES) },
      { path: 'emergency', loadChildren: () => import('./modules/emergency/emergency.routes').then((m) => m.EMERGENCY_ROUTES) },
      { path: 'emr', loadChildren: () => import('./modules/emr/emr.routes').then((m) => m.EMR_ROUTES) },
      { path: 'ot', loadChildren: () => import('./modules/ot/ot.routes').then((m) => m.OT_ROUTES) },
      { path: 'lab', loadChildren: () => import('./modules/lab/lab.routes').then((m) => m.LAB_ROUTES) },
      { path: 'radiology', loadChildren: () => import('./modules/radiology/radiology.routes').then((m) => m.RADIOLOGY_ROUTES) },
      { path: 'pharmacy', loadChildren: () => import('./modules/pharmacy/pharmacy.routes').then((m) => m.PHARMACY_ROUTES) },
      { path: 'billing', loadChildren: () => import('./modules/billing/billing.routes').then((m) => m.BILLING_ROUTES) },
      { path: 'insurance', loadChildren: () => import('./modules/insurance/insurance.routes').then((m) => m.INSURANCE_ROUTES) },
      { path: 'inventory', loadChildren: () => import('./modules/inventory/inventory.routes').then((m) => m.INVENTORY_ROUTES) },
      { path: 'hr', loadChildren: () => import('./modules/hr/hr.routes').then((m) => m.HR_ROUTES) },
      { path: 'finance', loadChildren: () => import('./modules/finance/finance.routes').then((m) => m.FINANCE_ROUTES) },
      { path: 'facility', loadChildren: () => import('./modules/facility/facility.routes').then((m) => m.FACILITY_ROUTES) },
      { path: 'analytics', loadChildren: () => import('./modules/analytics/analytics.routes').then((m) => m.ANALYTICS_ROUTES) },
      { path: 'admin', loadChildren: () => import('./modules/admin/admin.routes').then((m) => m.ADMIN_ROUTES) },
      { path: '', redirectTo: 'patients', pathMatch: 'full' },
    ],
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./core/auth/auth.service').then(() => {
        throw new Error('Login component not yet implemented');
      }),
  },
];
