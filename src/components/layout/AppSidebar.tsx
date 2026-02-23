import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard,
  Users,
  User,
  Building2,
  PlusCircle,
  Kanban,
  Bell,
  Settings,
  GraduationCap,
  Shield,
  ChevronDown,
  LogOut,
  MessageCircle,
  FileEdit,
  ClipboardCheck,
} from 'lucide-react';
import { useRole } from '@/contexts/RoleContext';
import { UserRole } from '@/types';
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
} from '@/components/ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

const studentNavItems = [
  { titleKey: 'nav.dashboard', url: '/student', icon: LayoutDashboard },
  { titleKey: 'nav.interviewResults', url: '/student/interview-results', icon: ClipboardCheck },
  { titleKey: 'nav.seniorExperiences', url: '/student/experiences', icon: GraduationCap },
  { titleKey: 'nav.interviewPrep', url: '/student/interview-prep', icon: MessageCircle },
  { titleKey: 'nav.profile', url: '/student/profile', icon: User },
  { titleKey: 'nav.resumeBuilder', url: '/student/resume', icon: FileEdit },
];

const companyNavItems = [
  { titleKey: 'nav.dashboard', url: '/company', icon: LayoutDashboard },
  { titleKey: 'nav.postInternship', url: '/company/post', icon: PlusCircle },
  { titleKey: 'nav.manageApplications', url: '/company/applications', icon: Kanban },
  { titleKey: 'nav.notifications', url: '/company/notifications', icon: Bell },
];

const adminNavItems = [
  { titleKey: 'nav.overview', url: '/admin', icon: LayoutDashboard },
  { titleKey: 'nav.manageStudents', url: '/admin/students', icon: Users },
  { titleKey: 'nav.manageCompanies', url: '/admin/companies', icon: Building2 },
  { titleKey: 'nav.systemRules', url: '/admin/settings', icon: Settings },
];

const roleLabelKeys: Record<UserRole, string> = {
  student: 'nav.studentPortal',
  company: 'nav.companyPortal',
  admin: 'nav.adminPanel',
};

export function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { currentRole, currentUser, logout } = useRole();

  if (!currentRole || !currentUser) return null;

  const items = currentRole === 'student' ? studentNavItems : currentRole === 'company' ? companyNavItems : adminNavItems;
  const label = t(roleLabelKeys[currentRole]);
  const RoleIcon = currentRole === 'student' ? GraduationCap : currentRole === 'company' ? Building2 : Shield;

  const isActive = (url: string) => {
    if (url === `/${currentRole}`) {
      return location.pathname === url;
    }
    return location.pathname.startsWith(url);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="border-b border-sidebar-border px-4 py-4">
        <div className="flex items-center gap-3">
          {currentRole === 'student' ? (
            <img src="/uit-logo.png" alt="UiT" className="h-10 w-10 object-contain flex-shrink-0" />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary">
              <RoleIcon className="h-5 w-5 text-sidebar-primary-foreground" />
            </div>
          )}
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold text-sidebar-foreground">{label}</span>
            <span className="text-xs text-sidebar-muted">UIt-Internship</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="px-3 text-xs font-medium uppercase tracking-wider text-sidebar-muted">
            {t('common.navigation')}
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-2">
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.titleKey}>
                  <SidebarMenuButton
                    asChild
                    className={cn(
                      'w-full justify-start gap-3 rounded-lg px-3 py-2.5 text-sidebar-foreground transition-colors',
                      isActive(item.url)
                        ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                        : 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    )}
                  >
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span className="font-medium">{t(item.titleKey)}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        {/* Switch Role (Demo) section ကို ဖယ်လိုက်ပါပြီ */}
        
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-sidebar-accent">
              <Avatar className="h-9 w-9">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground text-xs">
                  {currentUser.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-1 flex-col">
                <span className="text-sm font-medium text-sidebar-foreground">{currentUser.name}</span>
                <span className="text-xs text-sidebar-muted">{currentUser.email}</span>
              </div>
              <ChevronDown className="h-4 w-4 text-sidebar-muted" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              {t('common.profile')}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              {t('common.settings')}
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-destructive cursor-pointer" 
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              {t('common.signOut')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}