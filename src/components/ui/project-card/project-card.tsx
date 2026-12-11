'use client';

import { AppRoute, basePath } from '@/constants/const';
import { splitTextToParagraphs } from '@/utils/utils';
import clsx from 'clsx';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import s from './project-card.module.scss';

// ^======================== Project ========================^ //

type ProjectCardProps = {
  className: string;
  href: string;
  label: string;
  title: string;
  desc: string;
  fullDesc: string;
  technologies: string[];
  imgSrc: string;
};

export default function ProjectCard(projectCardProps: ProjectCardProps): React.JSX.Element {
  const { className, href, label, title, desc, fullDesc, technologies, imgSrc } = projectCardProps;

  const pathname = usePathname();
  const isDetailed = pathname === AppRoute.PROJECTS;

  return (
    <li className={clsx(className, s.project_card, { [s._detailed]: isDetailed })}>
      <a href={href} className={s.link} aria-label={label} target='_blank'>
        <div className={s.image_box}>
          <Image
            className={s.image}
            src={`${basePath}${imgSrc}`}
            alt=''
            width={417}
            height={234}
            sizes={
              isDetailed
                ? '(max-width: 577px) 93vw, (max-width: 1440px) calc(40vw - 50px), 515px'
                : '(max-width: 577px) calc(100vw - 62px), (max-width: 1024px) calc(50vw - 70px), (max-width: 1440px) calc(25vw - 62px), 296px'
            }
          />
        </div>
        <div className={s.info}>
          <p className={s.title}>{title}</p>
          <div className={s.description_box}>
            {splitTextToParagraphs(isDetailed ? fullDesc : desc).map((paragraph, index) => (
              <p key={index} className={s.description}>
                {paragraph}
              </p>
            ))}
          </div>
          <ul className={s.technologies}>
            {technologies.map((item) => (
              <li key={item} className={s.technology}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </a>
    </li>
  );
}
