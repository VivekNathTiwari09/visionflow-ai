import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Eye,
  CalendarDays,
  CalendarClock,
  Users,
  ShieldCheck,
  Workflow,
  Plug,
  Activity,
  ScrollText,
  Settings,
  Sparkles,
} from "lucide-react";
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
} from "@/components/ui/sidebar";

const primary = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Vision Agent", url: "/vision-agent", icon: Eye },
];

const operations = [
  { title: "Appointment Center", url: "/appointments", icon: CalendarDays },
  { title: "Availability Center", url: "/availability", icon: CalendarClock },
  { title: "Patient Operations", url: "/patients", icon: Users },
  { title: "Insurance Verification", url: "/insurance", icon: ShieldCheck },
];

const platform = [
  { title: "Workflow Automation", url: "/workflows", icon: Workflow },
  { title: "API Integrations", url: "/integrations", icon: Plug },
  { title: "Agent Monitoring", url: "/monitoring", icon: Activity },
  { title: "Audit Logs", url: "/audit", icon: ScrollText },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const path = useRouterState({ select: (r) => r.location.pathname });
  const isActive = (url: string) => (url === "/" ? path === "/" : path.startsWith(url));

  const renderGroup = (label: string, items: typeof primary) => (
    <SidebarGroup>
      {!collapsed && (
        <SidebarGroupLabel className="text-[10px] font-semibold tracking-[0.14em] uppercase text-muted-foreground/70 px-3">
          {label}
        </SidebarGroupLabel>
      )}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            const active = isActive(item.url);
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  isActive={active}
                  tooltip={item.title}
                  className="h-9 rounded-lg data-[active=true]:bg-primary-soft data-[active=true]:text-primary data-[active=true]:font-medium hover:bg-sidebar-accent transition-colors"
                >
                  <Link to={item.url}>
                    <item.icon className="size-4 shrink-0" strokeWidth={2} />
                    <span className="truncate">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border h-14 px-3 flex flex-row items-center gap-2">
        <div className="size-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow shrink-0">
          <Sparkles className="size-4 text-white" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight">VisionFlow</span>
            <span className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase">AI Operations</span>
          </div>
        )}
      </SidebarHeader>
      <SidebarContent className="gap-1 pt-2">
        {renderGroup("Overview", primary)}
        {renderGroup("Operations", operations)}
        {renderGroup("Platform", platform)}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-3">
        {!collapsed ? (
          <div className="rounded-lg bg-gradient-to-br from-primary-soft to-accent-teal-soft p-3 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-foreground">
              <span className="size-1.5 rounded-full bg-success animate-pulse-dot" />
              Agent Online
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground leading-snug">
              12 workflows running across 7 connected APIs.
            </p>
          </div>
        ) : (
          <div className="flex justify-center">
            <span className="size-2 rounded-full bg-success animate-pulse-dot" />
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
