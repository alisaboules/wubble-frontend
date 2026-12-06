import { TopBar } from '@/components/layout/topbar/Topbar';
import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { Tab, TabProvider } from '@/components/layout/navigation/TabContext';
import { Logo } from '@/components/layout/content/Logo';
import { NavigationMenuMobileWrapper } from '@/components/layout/navigation/NavigationMenuMobileWrapper';

export const instant = false;

const TABS: Tab[] = ['monitors', 'profile', 'menu'];

export default async function UserLayout({ children }: { children: React.ReactNode }) {
  const saved = (await cookies()).get('activeTab')?.value;
  const initialTab: Tab = saved && TABS.includes(saved as Tab) ? (saved as Tab) : 'monitors';

  return (
    <TabProvider initialTab={initialTab}>
      <div className="mx-auto mt-10 hidden w-full max-w-7xl md:block">
        <Suspense fallback={null}>
          <TopBar />
        </Suspense>
      </div>
      <div className="flex justify-center mt-10 md:hidden">
        <Logo />
      </div>
      {children}
      <NavigationMenuMobileWrapper />
    </TabProvider>
  );
}
