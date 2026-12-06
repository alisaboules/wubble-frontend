
'use client';

import Monitors from '@/assets/monitors.svg';
import Menu from '@/assets/menu.svg';
import UserCircle from '@/assets/userCircle.svg';
import { cn } from '@/utils/cn';
import { usePathname, useRouter } from 'next/navigation';
import { useTab } from './TabContext';

export function NavigationMenuMobile() {
  const pathname = usePathname();
  const router = useRouter();
  const { activeTab, setActiveTab } = useTab();

  const currentTab =
    pathname.startsWith('/profile') ? 'profile' : pathname.startsWith('/monitor') ? 'menu' : activeTab;

  const navigate = (tab: 'monitors' | 'profile' | 'menu') => {
    setActiveTab(tab);
    if (tab === 'profile') {
      router.push('/profile');
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-5 rounded-3xl bg-background px-12 py-5 text-border shadow-[0_0_50px_0_#00000040] md:hidden">
      <button onClick={() => navigate('monitors')}>
        <Monitors className={cn(currentTab === 'monitors' && 'text-foreground')} />
      </button>

      <button onClick={() => navigate('profile')}>
        <UserCircle className={cn(currentTab === 'profile' && 'text-foreground')} />
      </button>

      <button onClick={() => navigate('menu')}>
        <Menu className={cn(currentTab === 'menu' && 'text-foreground')} />
      </button>
    </div>
  );
}
