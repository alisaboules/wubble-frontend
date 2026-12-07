import { TopBar } from '@/components/layout/topbar/Topbar';
import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { Tab, TabProvider } from '@/components/layout/navigation/TabContext';
import { Logo } from '@/components/layout/content/Logo';
import { NavigationMenuMobile } from '@/components/layout/navigation/NavigationMenuMobile';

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
      <main className="flex-1">
        {children}
      </main>
       <footer className="flex justify-center px-4 pb-4 pt-6">
        <NavigationMenuMobile />
      </footer>
    </TabProvider>
  );
}
