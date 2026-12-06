'use client';

import { useEffect, useRef, useState } from 'react';
import { NavigationMenuMobile } from './NavigationMenuMobile';

export function NavigationMenuMobileWrapper() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { setIsVisible(entry.isIntersecting) },
      { threshold: 0 },
    );
    const target = document.getElementById('page-bottom');
    if (target) observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {isVisible && <NavigationMenuMobile />}
      <div id="page-bottom" className="h-px md:hidden" />
    </>
  );
}