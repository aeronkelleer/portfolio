'use client';

import Container from '@/components/layout/container/container';
import Background from '@/components/ui/background/background';
import Heading from '@/components/ui/heading/heading';
import MainButton from '@/components/ui/main-button/main-button';
import { AppRoute, basePath, Ext } from '@/constants/const';
import { useMouseMove } from '@/hooks/use-mouse-move';
import { getCurrentLanguage } from '@/store/processes/language.slice';
import { useAppSelector } from '@/store/store-hooks';
import { MultiLangString } from '@/types/types';
import { splitTextToParagraphs } from '@/utils/utils';
import clsx from 'clsx';
import Image from 'next/image';
import { useRef } from 'react';
import s from './hero-section.module.scss';
import { useAnimation } from './use-animation';

// @======================== HeroSection ========================@ //

interface HeroSectionProps {
  heading: MultiLangString;
  text: MultiLangString;
}

export default function HeroSection(props: HeroSectionProps) {
  const { heading, text } = props;

  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const projectsButtonRef = useRef<HTMLDivElement | null>(null);
  const cvButtonRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const topCircleRef = useRef<HTMLDivElement | null>(null);
  const bottomCircleRef = useRef<HTMLDivElement | null>(null);

  useAnimation({
    sectionRef,
    headingRef,
    textRef,
    projectsButtonRef,
    cvButtonRef,
    imageRef,
    topCircleRef,
    bottomCircleRef,
  });

  useMouseMove(topCircleRef, 10);
  useMouseMove(bottomCircleRef, 20);

  const currentLanguage = useAppSelector(getCurrentLanguage);
  const lang = currentLanguage.prefix;

  return (
    <section className={clsx(s.section)} ref={sectionRef}>
      <Background className={s.bg}>
        <div className={clsx(s.circle, s._top)} ref={topCircleRef}>
          <div className={s.circleInner} />
        </div>
        <div className={clsx(s.circle, s._bottom)} ref={bottomCircleRef}>
          <div className={s.circleInner} />
        </div>
        <Image src={`${basePath}/img/bg/background.png`} alt='background' fill loading='eager' />
      </Background>
      <Container>
        <div className={s.inner}>
          <div className={s.info}>
            <Heading className={s.heading} ref={headingRef} type='main'>
              {heading[lang]}
            </Heading>
            <div className={s.text_box} ref={textRef}>
              {splitTextToParagraphs(text[lang]).map((item, index) => (
                <p key={index} className={s.text}>
                  {item}
                </p>
              ))}
            </div>
            <div className={s.button_box}>
              <div className={s.button_wrapper} ref={projectsButtonRef}>
                <MainButton
                  className={s.button}
                  href={AppRoute.PROJECTS}
                  text={lang === 'en' ? 'View Projects' : 'Смотреть проекты'}
                  iconPath={`${basePath}/img/icons/go-to-arrow.svg`}
                  color='gray'
                />
              </div>
              <div className={s.button_wrapper} ref={cvButtonRef}>
                <MainButton
                  className={s.button}
                  href={`${''}/files/Aleksandr_Kislov_Frontend_Developer_${lang}.pdf`}
                  text={lang === 'en' ? 'Download CV' : 'Скачать резюме'}
                  iconPath={`${basePath}/img/icons/download-arrow.svg`}
                  download
                />
              </div>
            </div>
          </div>
          <div className={s.image_box} ref={imageRef}>
            <Image
              className={s.image}
              src={`${basePath}/img/avatar-big${Ext.PNG}`}
              width={1080}
              height={1080}
              sizes='(max-width: 577px) max(58.925vw, 270px), 580px'
              alt=''
              loading='eager'
              fetchPriority='high'
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
