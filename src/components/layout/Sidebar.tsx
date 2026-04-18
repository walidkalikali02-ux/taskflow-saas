
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  LayoutDashboard,
  CheckSquare,
  Zap,
  FolderOpen,
  Users,
  BarChart3,
  CreditCard,
  Key,
  Webhook,
  Puzzle,
  Settings,
  Bell,
  ChevronLeft,
  ChevronRight,
  Building2,
  Shield
} from 'lucide-react';
import { useAuthStore, useNotificationStore } from '@/stores';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

interface NavItem {
  to: string;
  icon: React.ElementType;
  label: string;
  badge?: number;
  end?: boolean;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { currentOrganization } = useAuthStore();
  const { unreadCount } = useNotificationStore();

  const isRTL = i18n.language === 'ar';

  const mainNavItems: NavItem[] = [
    { to: '/', icon: LayoutDashboard, label: t('navigation.dashboard') },
    { to: '/tasks', icon: CheckSquare, label: t('navigation.tasks') },
    { to: '/automations', icon: Zap, label: t('navigation.automations') },
    { to: '/workspaces', icon: FolderOpen, label: t('navigation.workspaces') },
    { to: '/members', icon: Users, label: t('navigation.members') },
  ];

  const analyticsNavItems: NavItem[] = [
    { to: '/analytics', icon: BarChart3, label: t('navigation.analytics') },
    { to: '/audit-log', icon: Shield, label: t('navigation.auditLog') },
  ];

  const integrationNavItems: NavItem[] = [
    { to: '/api-keys', icon: Key, label: t('navigation.apiKeys') },
    { to: '/webhooks', icon: Webhook, label: t('navigation.webhooks') },
    { to: '/integrations', icon: Puzzle, label: t('navigation.integrations') },
  ];

  const settingsNavItems: NavItem[] = [
    { to: '/notifications', icon: Bell, label: t('navigation.notifications'), badge: unreadCount },
    { to: '/billing', icon: CreditCard, label: t('navigation.billing') },
    { to: '/settings', icon: Settings, label: t('navigation.settings') },
  ];

  const renderNavItem = (item: NavItem) => {
    const Icon = item.icon;
    const isActive = item.to === '/' 
      ? location.pathname === '/' 
      : location.pathname.startsWith(item.to);

    const content = (
      <NavLink
        to={item.to}
        className={cn(
          'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 group',
          'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
          isActive 
            ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm' 
            : 'text-sidebar-foreground/70',
          collapsed && 'justify-center px-2',
          !collapsed && isRTL && 'flex-row-reverse text-right'
        )}
      >
        <Icon className={cn("h-4 w-4 flex-shrink-0 transition-colors", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
        {!collapsed && (
          <>
            <span className={cn("flex-1", isRTL && "text-right")}>{item.label}</span>
            {item.badge ? (
              <Badge variant="secondary" className="h-5 w-5 p-0 flex items-center justify-center rounded-full text-[10px]">
                {item.badge}
              </Badge>
            ) : null}
          </>
        )}
      </NavLink>
    );

    if (collapsed) {
      return (
        <Tooltip key={item.to} delayDuration={0}>
          <TooltipTrigger asChild>
            {content}
          </TooltipTrigger>
          <TooltipContent
            side={isRTL ? 'left' : 'right'}
            className={cn("flex items-center gap-2", isRTL && "flex-row-reverse text-right")}
          >
            {item.label}
            {item.badge ? <Badge variant="secondary" className="text-[10px] h-4 min-w-4 p-0.5">{item.badge}</Badge> : null}
          </TooltipContent>
        </Tooltip>
      );
    }

    return <div key={item.to}>{content}</div>;
  };

  return (
    <aside
      className={cn(
        'relative flex flex-col bg-sidebar transition-all duration-300 ease-in-out border-r',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border/50">
        {!collapsed && (
          <div className={cn(
            "flex items-center gap-2 font-semibold text-lg tracking-tight text-sidebar-foreground",
            isRTL && "flex-row-reverse"
          )}>
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Building2 className="h-5 w-5" />
            </div>
            <span>TaskFlow</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className={cn("h-8 w-8 text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent", collapsed && "mx-auto")}
          onClick={onToggle}
        >
          {collapsed ? (
            isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />
          ) : (
            isRTL ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      <ScrollArea className="flex-1 py-4">
        <nav className="space-y-6 px-2">
          <div className="space-y-1">
            {!collapsed && (
              <h4 className={cn(
                "px-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-2",
                isRTL && "text-right"
              )}>
                {t('navigation.menu')}
              </h4>
            )}
            {mainNavItems.map(renderNavItem)}
          </div>
          
          <Separator className="bg-sidebar-border/50 mx-2 w-auto" />
          
          <div className="space-y-1">
            {!collapsed && (
              <h4 className={cn(
                "px-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-2",
                isRTL && "text-right"
              )}>
                {t('navigation.analytics')}
              </h4>
            )}
            {analyticsNavItems.map(renderNavItem)}
          </div>

          <Separator className="bg-sidebar-border/50 mx-2 w-auto" />

          <div className="space-y-1">
            {!collapsed && (
              <h4 className={cn(
                "px-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-2",
                isRTL && "text-right"
              )}>
                {t('navigation.integration')}
              </h4>
            )}
            {integrationNavItems.map(renderNavItem)}
          </div>

          <Separator className="bg-sidebar-border/50 mx-2 w-auto" />

          <div className="space-y-1">
            {!collapsed && (
              <h4 className={cn(
                "px-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-2",
                isRTL && "text-right"
              )}>
                {t('navigation.settings')}
              </h4>
            )}
            {settingsNavItems.map(renderNavItem)}
          </div>
        </nav>
      </ScrollArea>

      <div className="p-4 border-t border-sidebar-border/50">
        {currentOrganization && (
          <div className={cn(
            "flex items-center gap-3 p-2 rounded-lg bg-sidebar-accent/50 border border-sidebar-border/50",
            collapsed && "justify-center p-0 h-10 w-10 bg-transparent border-0",
            !collapsed && isRTL && "flex-row-reverse text-right"
          )}>
             {!collapsed ? (
               <>
                 <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    {currentOrganization.name.charAt(0).toUpperCase()}
                 </div>
                <div className={cn("flex-1 overflow-hidden", isRTL && "text-right")}>
                   <p className="text-sm font-medium truncate text-sidebar-foreground">{currentOrganization.name}</p>
                   <p className="text-xs text-sidebar-foreground/60 truncate">Free Plan</p>
                 </div>
               </>
             ) : (
               <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center text-primary cursor-default">
                      {currentOrganization.name.charAt(0).toUpperCase()}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side={isRTL ? "left" : "right"}>
                    {currentOrganization.name}
                  </TooltipContent>
               </Tooltip>
             )}
          </div>
        )}
      </div>
    </aside>
  );
}
