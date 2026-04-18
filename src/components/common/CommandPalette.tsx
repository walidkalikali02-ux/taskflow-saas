import { useState, useEffect, useMemo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import {
  LayoutDashboard,
  CheckSquare,
  Zap,
  FolderOpen,
  Users,
  BarChart3,
  Settings,
  Plus,
  LogOut,
  Moon,
  Sun,
  Languages,
  HelpCircle,
  Keyboard
} from 'lucide-react';
import { useAuthStore, useWorkspaceStore } from '@/stores';
import { useTheme } from '@/hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface CommandItemData {
  id: string;
  title: string;
  icon: React.ElementType;
  shortcut?: string;
  action: () => void;
  section: string;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  const { workspaces, tasks } = useWorkspaceStore();
  const { theme, setTheme } = useTheme();
  const [search, setSearch] = useState('');

  const toggleLanguage = useCallback(() => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
  }, [i18n]);

  const commands: CommandItemData[] = useMemo(() => [
    // Navigation
    {
      id: 'nav-dashboard',
      title: t('navigation.dashboard'),
      icon: LayoutDashboard,
      shortcut: 'G D',
      action: () => { navigate('/'); onOpenChange(false); },
      section: t('commands.navigation')
    },
    {
      id: 'nav-tasks',
      title: t('navigation.tasks'),
      icon: CheckSquare,
      shortcut: 'G T',
      action: () => { navigate('/tasks'); onOpenChange(false); },
      section: t('commands.navigation')
    },
    {
      id: 'nav-automations',
      title: t('navigation.automations'),
      icon: Zap,
      shortcut: 'G A',
      action: () => { navigate('/automations'); onOpenChange(false); },
      section: t('commands.navigation')
    },
    {
      id: 'nav-workspaces',
      title: t('navigation.workspaces'),
      icon: FolderOpen,
      action: () => { navigate('/workspaces'); onOpenChange(false); },
      section: t('commands.navigation')
    },
    {
      id: 'nav-members',
      title: t('navigation.members'),
      icon: Users,
      action: () => { navigate('/members'); onOpenChange(false); },
      section: t('commands.navigation')
    },
    {
      id: 'nav-analytics',
      title: t('navigation.analytics'),
      icon: BarChart3,
      action: () => { navigate('/analytics'); onOpenChange(false); },
      section: t('commands.navigation')
    },
    {
      id: 'nav-settings',
      title: t('navigation.settings'),
      icon: Settings,
      shortcut: 'G S',
      action: () => { navigate('/settings'); onOpenChange(false); },
      section: t('commands.navigation')
    },

    // Actions
    {
      id: 'action-create-task',
      title: t('tasks.create'),
      icon: Plus,
      shortcut: 'C T',
      action: () => { navigate('/tasks'); onOpenChange(false); },
      section: t('commands.actions')
    },
    {
      id: 'action-create-automation',
      title: t('automation.create'),
      icon: Zap,
      action: () => { navigate('/automations/new'); onOpenChange(false); },
      section: t('commands.actions')
    },
    {
      id: 'action-create-workspace',
      title: t('workspace.create'),
      icon: FolderOpen,
      action: () => { navigate('/workspaces'); onOpenChange(false); },
      section: t('commands.actions')
    },

    // Preferences
    {
      id: 'pref-theme',
      title: theme === 'dark' ? t('settings.light') : t('settings.dark'),
      icon: theme === 'dark' ? Sun : Moon,
      action: () => { setTheme(theme === 'dark' ? 'light' : 'dark'); onOpenChange(false); },
      section: t('settings.appearance')
    },
    {
      id: 'pref-language',
      title: i18n.language === 'en' ? 'العربية' : 'English',
      icon: Languages,
      action: () => { toggleLanguage(); onOpenChange(false); },
      section: t('settings.appearance')
    },

    // Help
    {
      id: 'help-shortcuts',
      title: t('navigation.keyboardShortcuts'),
      icon: Keyboard,
      shortcut: '?',
      action: () => { onOpenChange(false); },
      section: t('navigation.help')
    },
    {
      id: 'help-support',
      title: t('navigation.help'),
      icon: HelpCircle,
      action: () => { onOpenChange(false); },
      section: t('navigation.help')
    },

    // Account
    {
      id: 'account-logout',
      title: t('auth.logout'),
      icon: LogOut,
      action: () => { logout(); navigate('/login'); onOpenChange(false); },
      section: t('navigation.profile')
    },
  ], [t, i18n.language, theme, navigate, onOpenChange, logout, setTheme, toggleLanguage]);

  // Group commands by section
  const groupedCommands = useMemo(() => {
    const groups: Record<string, CommandItemData[]> = {};
    commands.forEach(cmd => {
      if (!groups[cmd.section]) groups[cmd.section] = [];
      groups[cmd.section].push(cmd);
    });
    return groups;
  }, [commands]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenChange]);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput
        placeholder={t('commands.placeholder')}
        value={search}
        onValueChange={setSearch}
      />
      <CommandList>
        <CommandEmpty>{t('search.noResults')}</CommandEmpty>
        
        {Object.entries(groupedCommands).map(([section, items]) => (
          <CommandGroup key={section} heading={section}>
            {items.map((item) => (
              <CommandItem
                key={item.id}
                onSelect={item.action}
                className="flex items-center gap-2"
              >
                <item.icon className="h-4 w-4 text-muted-foreground" />
                <span className="flex-1">{item.title}</span>
                {item.shortcut && (
                  <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                    {item.shortcut.split(' ').map((key, i) => (
                      <span key={i}>{key}</span>
                    ))}
                  </kbd>
                )}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}

        {/* Recent Workspaces */}
        {workspaces.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading={t('navigation.workspaces')}>
              {workspaces.slice(0, 5).map((workspace) => (
                <CommandItem
                  key={workspace.id}
                  onSelect={() => { 
                    navigate(`/workspaces?w=${workspace.id}`); 
                    onOpenChange(false); 
                  }}
                >
                  <FolderOpen className="h-4 w-4 text-muted-foreground mr-2" />
                  {workspace.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        {/* Recent Tasks */}
        {tasks.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading={t('navigation.tasks')}>
              {tasks.slice(0, 5).map((task) => (
                <CommandItem
                  key={task.id}
                  onSelect={() => { 
                    navigate(`/tasks/${task.id}`); 
                    onOpenChange(false); 
                  }}
                >
                  <CheckSquare className="h-4 w-4 text-muted-foreground mr-2" />
                  {task.title}
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </CommandDialog>
  );
}
