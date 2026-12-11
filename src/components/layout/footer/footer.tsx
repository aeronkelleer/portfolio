'use client';

import Heading from '@/components/ui/heading/heading';
import { basePath } from '@/constants/const';
import { getCurrentLanguage } from '@/store/processes/language.slice';
import { useAppSelector } from '@/store/store-hooks';
import { Contact } from '@/types/types';
import Image from 'next/image';
import Container from '../container/container';
import s from './footer.module.scss';

// $======================== Footer ========================$ //

interface FooterProps {
  contacts: Contact[];
}

export default function Footer(props: FooterProps): React.JSX.Element {
  const { contacts } = props;

  const currentLanguage = useAppSelector(getCurrentLanguage);
  const lang = currentLanguage.prefix;

  return (
    <footer className={s.footer} id='contact'>
      <Container>
        <div className={s.inner}>
          <Heading className={s.heading}>{lang === 'en' ? 'Connect with me' : 'Свяжитесь со мной'}</Heading>
          <ul className={s.list}>
            {contacts.map(({ href, icon, text }) => {
              return (
                <li key={text} className={s.item}>
                  <a href={href} className={s.link} target='_blank'>
                    <div className={s.icon}>
                      <Image src={`${basePath}${icon}`} alt='' fill />
                    </div>
                    {text}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
