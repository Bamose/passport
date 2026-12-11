import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@mesob/ui/components/sidebar';
import { IconBook2, IconLogout } from '@tabler/icons-react';
import { Link, useRouterState } from '@tanstack/react-router';
import { BrandMark } from '@/components/brand-mark';
import { NAV_GROUPS } from '@/components/nav-items';
import { ThemeSwitch } from '@/components/theme-switch';
import { useAccessKey } from '@/hooks/use-access-key';
import { accessKey, BUILT_IN_KEY } from '@/lib/access-key';
import { apiUrl } from '@/lib/openapi-client';

const itemClass =
  'gap-2.5 bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground data-[active=true]:bg-primary/10 data-[active=true]:font-medium data-[active=true]:text-primary';

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const key = useAccessKey();
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader className="px-3 py-4">
        <Link className="flex items-center gap-2.5" to="/dashboard">
          <BrandMark />
          <span className="flex flex-col leading-tight">
            <span className="font-semibold tracking-tight">PassGuard</span>
            <span className="text-xs text-muted-foreground">
              Supervisor console
            </span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {NAV_GROUPS.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map(({ to, label, icon: Icon }) => (
                  <SidebarMenuItem key={to}>
                    <SidebarMenuButton
                      className={itemClass}
                      isActive={pathname.startsWith(to)}
                      onClick={() => setOpenMobile(false)}
                      render={<Link to={to} />}
                    >
                      <Icon aria-hidden="true" size={18} />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="gap-3 px-3 pb-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className={itemClass}
              render={(props) => (
                <a
                  {...props}
                  href={`${apiUrl}/api/docs`}
                  rel="noreferrer"
                  target="_blank"
                />
              )}
            >
              <IconBook2 aria-hidden="true" size={18} />
              <span>API reference</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          {key && !BUILT_IN_KEY ? (
            <SidebarMenuItem>
              <SidebarMenuButton
                className={itemClass}
                onClick={() => accessKey.set('')}
              >
                <IconLogout aria-hidden="true" size={18} />
                <span>Sign out</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ) : null}
        </SidebarMenu>
        <ThemeSwitch />
      </SidebarFooter>
    </Sidebar>
  );
}
