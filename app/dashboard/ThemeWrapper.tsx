'use client';

import { useTheme } from './ThemeContext';

export default function ThemeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { bgClass, textClass } = useTheme();

  return (
    <div
      className={`flex h-screen ${bgClass} ${textClass} font-sans transition-colors duration-300`}
    >
      {children}
    </div>
  );
}
