import { FaHouseUser, FaLaptopCode, FaOsi, FaStore } from 'react-icons/fa';

import type { ReactNode } from 'react';
import type { Messages } from 'next-intl';

export type NavigationTranslationKey = Extract<keyof Messages['common'], `navigation_${string}`>;

export type LinkType = {
  href: string;
  icon: ReactNode;
  t: NavigationTranslationKey;
};

export type ServiceId = 'consumer' | 'commercial' | 'freelance' | 'open-source';

export const serviceHrefs = {
  'consumer': '/consumer',
  'commercial': '/commercial',
  'freelance': '/freelance',
  'open-source': '/open-source',
} as const satisfies Record<ServiceId, string>;

export const serviceLinks = [
  {
    href: serviceHrefs.consumer,
    icon: <FaHouseUser aria-hidden />,
    t: 'navigation_consumer',
  },
  {
    href: serviceHrefs.commercial,
    icon: <FaStore aria-hidden />,
    t: 'navigation_commercial',
  },
  {
    href: serviceHrefs.freelance,
    icon: <FaLaptopCode aria-hidden />,
    t: 'navigation_freelance',
  },
  {
    href: serviceHrefs['open-source'],
    icon: <FaOsi aria-hidden />,
    t: 'navigation_open-source',
  },
] as const satisfies readonly LinkType[];
