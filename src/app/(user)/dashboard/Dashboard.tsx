'use client';

import { MyMonitors } from '@/components/layout/content/MyMonitors';
import { Events } from '@/components/layout/content/Events';
import { Profile } from '@/components/layout/content/Profile';
import { useTab } from '@/components/layout/navigation/TabContext';

export default function Dashboard() {
  const { activeTab } = useTab();

  return (
    <>
      <div className="hidden md:flex mx-auto mt-20 w-full max-w-7xl flex-col gap-1">
        <MyMonitors />
        <Events />
      </div>

      <div className="flex md:hidden w-full flex-col items-center justify-center my-10">
        {activeTab === 'monitors' && <MyMonitors />}
        {activeTab === 'profile' && <Profile />}
        {activeTab === 'menu' && <Events />}
      </div>
    </>
  );
}
