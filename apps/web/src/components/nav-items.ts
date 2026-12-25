import {
  IconCertificate,
  IconCpu,
  IconDeviceMobile,
  IconDeviceMobileCog,
  IconLayoutDashboard,
  IconListCheck,
  IconScale,
  IconTimeline,
  IconUsers,
} from '@tabler/icons-react';

export const NAV_GROUPS = [
  {
    label: 'Monitor',
    items: [
      { to: '/dashboard', label: 'Overview', icon: IconLayoutDashboard },
      { to: '/checks', label: 'Checks', icon: IconListCheck },
      { to: '/audit', label: 'Audit log', icon: IconTimeline },
    ],
  },
  {
    label: 'Manage',
    items: [
      { to: '/devices', label: 'Devices', icon: IconDeviceMobile },
      { to: '/kiosks', label: 'Kiosks', icon: IconDeviceMobileCog },
      { to: '/users', label: 'Users', icon: IconUsers },
    ],
  },
  {
    label: 'Configuration',
    items: [
      { to: '/models', label: 'Face engines', icon: IconCpu },
      { to: '/policy', label: 'Policy', icon: IconScale },
      { to: '/trust-store', label: 'Trust store', icon: IconCertificate },
    ],
  },
] as const;
