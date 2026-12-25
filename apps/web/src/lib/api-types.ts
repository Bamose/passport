import type { components } from '@/data/openapi';

type Schemas = components['schemas'];

export type User = Schemas['User'];
export type UserRole = Schemas['UserRole'];
export type UserStatus = Schemas['UserStatus'];
export type Device = Schemas['DeviceListItem'];
export type DeviceStatus = Schemas['DeviceStatus'];
export type Kiosk = Schemas['Kiosk'];
export type ModelVersion = Schemas['ModelVersion'];
export type PolicyVersion = Schemas['PolicyVersion'];
export type TrustStoreVersion = Schemas['TrustStoreVersion'];
export type AuditEvent = Schemas['AuditEvent'];
