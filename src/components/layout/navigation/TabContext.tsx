
'use client';

import { createContext, useContext, useState } from 'react';

export type Tab = 'monitors' | 'profile' | 'menu';

type TabContextType = {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
};

const TabContext = createContext<TabContextType | null>(null);

export function TabProvider({
  children,
  initialTab,
}: {
  children: React.ReactNode;
  initialTab: Tab;
}) {
  const [activeTab, setActiveTabState] = useState<Tab>(initialTab);

  const setActiveTab = (tab: Tab) => {
    setActiveTabState(tab);
    document.cookie = `activeTab=${tab}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <TabContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabContext.Provider>
  );
}

export function useTab() {
  const context = useContext(TabContext);

  if (!context) {
    throw new Error('useTab must be used inside TabProvider');
  }

  return context;
}
