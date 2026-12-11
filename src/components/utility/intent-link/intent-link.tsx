'use client';

import { AppRoute } from '@/constants/const';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { ComponentProps } from 'react';

type IntentLinkProps = Omit<ComponentProps<typeof Link>, 'href' | 'prefetch' | 'onMouseEnter' | 'onPointerDown'> & {
  href: string;
};

const routes = new Set<string>(Object.values(AppRoute));
const prefetchedRoutes = new Set<string>();

export default function IntentLink({ href, ...props }: IntentLinkProps): React.JSX.Element {
  const router = useRouter();
  const pathname = usePathname();

  const prefetch = () => {
    if (props.download || href === pathname || !routes.has(href) || prefetchedRoutes.has(href)) return;

    prefetchedRoutes.add(href);

    router.prefetch(href, {
      onInvalidate: () => {
        prefetchedRoutes.delete(href);
      },
    });
  };

  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onMouseEnter={prefetch}
      onPointerDown={(event) => {
        if (event.button === 0) prefetch();
      }}
    />
  );
}
