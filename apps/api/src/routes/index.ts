import { OpenAPIHono } from '@hono/zod-openapi';
import checksRoutes from '@/routes/checks/checks.route';
import demoReferencesRoutes from '@/routes/demo-references/demo-references.route';
import devicesRoutes from '@/routes/devices/devices.route';
import healthRoutes from '@/routes/health/health.route';
import verifyRoutes from '@/routes/verify/verify.route';
import type { AppContext } from '@/types/context';

const routes = new OpenAPIHono<AppContext>();

routes.route('/health', healthRoutes);
routes.route('/verify', verifyRoutes);
routes.route('/checks', checksRoutes);
routes.route('/devices', devicesRoutes);
routes.route('/demo-references', demoReferencesRoutes);

export default routes;
