import { HEADER_SOCIALS_ITEMS } from '@/constants/header-socials-items';
import s from './header-socials.module.scss';

// ^======================== HeaderSocials ========================^ //

export default function HeaderSocials(): React.JSX.Element {
  return (
    <div className={s.headerSocials}>
      <ul className={s.list}>
        {HEADER_SOCIALS_ITEMS.map(({ href, label, icon }) => (
          <li key={href} className={s.item}>
            <a
              href={href}
              className={s.link}
              aria-label={label}
              target='_blank'
              style={{ maskImage: `url("${icon}")` }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
