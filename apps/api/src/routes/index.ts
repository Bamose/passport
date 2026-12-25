import { OpenAPIHono } from '@hono/zod-openapi';
import auditEventsRoutes from '@/routes/audit-events/audit-events.route';
import checksRoutes from '@/routes/checks/checks.route';
import demoReferencesRoutes from '@/routes/demo-references/demo-references.route';
import devicesRoutes from '@/routes/devices/devices.route';
import healthRoutes from '@/routes/health/health.route';
import kiosksRoutes from '@/routes/kiosks/kiosks.route';
import modelVersionsRoutes from '@/routes/model-versions/model-versions.route';
import policyVersionsRoutes from '@/routes/policy-versions/policy-versions.route';
import trustStoreVersionsRoutes from '@/routes/trust-store-versions/trust-store-versions.route';
import usersRoutes from '@/routes/users/users.route';
import verifyRoutes from '@/routes/verify/verify.route';
import type { AppContext } from '@/types/context';

const routes = new OpenAPIHono<AppContext>();

routes.route('/health', healthRoutes);
routes.route('/verify', verifyRoutes);
routes.route('/checks', checksRoutes);
routes.route('/devices', devicesRoutes);
routes.route('/kiosks', kiosksRoutes);
routes.route('/demo-references', demoReferencesRoutes);
routes.route('/users', usersRoutes);
routes.route('/model-versions', modelVersionsRoutes);
routes.route('/policy-versions', policyVersionsRoutes);
routes.route('/trust-store-versions', trustStoreVersionsRoutes);
routes.route('/audit-events', auditEventsRoutes);

export default routes;
