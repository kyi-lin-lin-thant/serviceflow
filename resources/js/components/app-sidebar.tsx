import { Link } from '@inertiajs/react';
import { Bell, CalendarDays, CreditCard, FileText, FolderTree, LayoutGrid, MessageSquare, Receipt, Users } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Notifications',
        href: '/notifications',
        icon: Bell,
    },
    {
        title: 'Bookings',
        href: '/bookings',
        icon: CalendarDays,
    },
    {
        title: 'Service Jobs',
        href: '/jobs',
        icon: CalendarDays,
    },
    {
        title: 'Services',
        href: '/services',
        icon: FileText,
    },
    {
        title: 'Categories',
        href: '/service-categories',
        icon: FolderTree,
    },
    {
        title: 'Assignments',
        href: '/job-assignments',
        icon: Users,
    },
    {
        title: 'Availability',
        href: '/staff-availability',
        icon: CalendarDays,
    },
    {
        title: 'Invoices',
        href: '/invoices',
        icon: Receipt,
    },
    {
        title: 'Payments',
        href: '/payments',
        icon: CreditCard,
    },
    {
        title: 'Reviews',
        href: '/reviews',
        icon: MessageSquare,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
