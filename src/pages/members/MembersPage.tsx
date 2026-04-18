import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Search, MoreHorizontal, Mail, UserX, UserCheck, Shield, Users, Filter } from 'lucide-react';
import { useAuthStore } from '@/stores';
import { format } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import type { VariantProps } from 'class-variance-authority';
import { badgeVariants } from '@/components/ui/variants';

const roles = ['owner', 'admin', 'member', 'viewer', 'guest'];

export function MembersPage() {
  const { t, i18n } = useTranslation();
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  // Mock members data
  const members = [
    {
      id: '1',
      name: user?.firstName + ' ' + user?.lastName,
      email: user?.email,
      role: 'owner',
      status: 'active',
      joinedAt: user?.createdAt ?? new Date('2025-01-01'),
      lastActive: new Date('2025-01-10'),
      avatar: null
    },
    // Add dummy data for visual testing
    {
      id: '2',
      name: 'Sarah Connor',
      email: 'sarah@skynet.com',
      role: 'admin',
      status: 'active',
      joinedAt: new Date('2025-01-05'),
      lastActive: new Date('2025-01-09'),
      avatar: null
    },
    {
      id: '3',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'member',
      status: 'invited',
      joinedAt: new Date('2025-01-08'),
      lastActive: null,
      avatar: null
    }
  ];

  const filteredMembers = members.filter(member =>
    member.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadgeVariant = (role: string): VariantProps<typeof badgeVariants>['variant'] => {
    switch (role) {
      case 'owner': return 'default'; // Purple/Primary usually
      case 'admin': return 'secondary';
      default: return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'text-green-500 bg-green-50' : 'text-amber-500 bg-amber-50';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-0 bg-background/95 backdrop-blur z-10 py-4 border-b">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t('members.title')}</h1>
          <p className="text-muted-foreground text-sm">
            Manage your team members and their permissions.
          </p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline" size="sm" className="hidden sm:flex">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button onClick={() => setInviteDialogOpen(true)} size="sm" className="shadow-sm">
            <Plus className="mr-2 h-4 w-4" />
            {t('members.invite')}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{members.length}</div>
            <p className="text-xs text-muted-foreground">
              +2 from last month
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">
              Currently online
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Invites</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">
              Waiting for acceptance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Members List */}
      <Card className="border-border/60 shadow-sm overflow-hidden">
        <div className="p-4 border-b flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t('search.placeholder')}
              className="pl-9 h-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex-1" />
           <Select defaultValue="all">
            <SelectTrigger className="w-[130px] h-9">
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              {roles.map(role => (
                <SelectItem key={role} value={role}>{role}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[300px]">{t('members.email')}</TableHead>
              <TableHead>{t('members.role')}</TableHead>
              <TableHead>{t('members.status')}</TableHead>
              <TableHead>{t('members.joined')}</TableHead>
              <TableHead>{t('members.lastActive')}</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMembers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <p>No members found matching your search.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredMembers.map((member) => (
                <TableRow key={member.id} className="group hover:bg-muted/30 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border-2 border-background">
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                          {member.name?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getRoleBadgeVariant(member.role)} className="capitalize font-normal">
                      {member.role === 'owner' && <Shield className="mr-1 h-3 w-3 fill-current" />}
                      {t(`members.roles.${member.role}`)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("capitalize border-0 font-normal", getStatusColor(member.status))}>
                      {member.status === 'active' ? <UserCheck className="mr-1 h-3 w-3" /> : <Mail className="mr-1 h-3 w-3" />}
                      {t(`members.${member.status}`)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {member.joinedAt ? format(new Date(member.joinedAt), 'MMM d, yyyy', { locale: dateLocale }) : '-'}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {member.lastActive ? format(new Date(member.lastActive), 'MMM d, yyyy', { locale: dateLocale }) : '-'}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <UserCheck className="mr-2 h-4 w-4" />
                          {t('members.changeRole')}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                          <UserX className="mr-2 h-4 w-4" />
                          {t('members.remove')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Invite Dialog */}
      <Dialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{t('members.invite')}</DialogTitle>
            <DialogDescription>
              Invite a new member to your workspace. They will receive an email invitation.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{t('auth.email')}</label>
              <Input placeholder="colleague@company.com" />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{t('members.role')}</label>
              <Select defaultValue="member">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role} value={role}>
                      <div className="flex flex-col items-start">
                        <span className="capitalize font-medium">{t(`members.roles.${role}`)}</span>
                        <span className="text-xs text-muted-foreground">
                          {role === 'admin' ? 'Can manage settings and members' : 
                           role === 'owner' ? 'Full access to everything' :
                           role === 'viewer' ? 'Read-only access' : 'Can create and edit tasks'}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInviteDialogOpen(false)}>
              {t('app.cancel')}
            </Button>
            <Button onClick={() => setInviteDialogOpen(false)}>
              <Mail className="mr-2 h-4 w-4" />
              {t('members.invite')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
