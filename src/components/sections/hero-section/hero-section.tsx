'use client';

import Container from '@/components/layout/container/container';
import Picture from '@/components/shared/picture/picture';
import Background from '@/components/ui/background/background';
import Heading from '@/components/ui/heading/heading';
import MainButton from '@/components/ui/main-button/main-button';
import { AppRoute, basePath, Ext } from '@/constants/const';
import { useMouseMove } from '@/hooks/use-mouse-move';
import { gsap, useGSAP } from '@/lib/gsap';
import { getCurrentLanguage } from '@/store/processes/language.slice';
import { useAppSelector } from '@/store/store-hooks';
import { MultiLangString } from '@/types/types';
import { splitTextToParagraphs } from '@/utils/utils';
import clsx from 'clsx';
import Image from 'next/image';
import { useRef } from 'react';
import s from './hero-section.module.scss';

// @======================== HeroSection ========================@ //

interface HeroSectionProps {
  heading: MultiLangString;
  text: MultiLangString;
}

export default function HeroSection(props: HeroSectionProps) {
  const { heading, text } = props;

  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const projectsButtonRef = useRef<HTMLDivElement>(null);
  const cvButtonRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const topCircleRef = useRef<HTMLDivElement>(null);
  const bottomCircleRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap
      .timeline({
        defaults: {
          duration: 0.3,
          ease: 'power2.out',
        },
      })
      .to(sectionRef.current, {
        autoAlpha: 1,
      })
      .from(headingRef.current, {
        xPercent: -25,
        opacity: 0,
      })
      .from(textRef.current, {
        xPercent: -25,
        opacity: 0,
      })
      .from(projectsButtonRef.current, {
        xPercent: -25,
        opacity: 0,
      })
      .from(cvButtonRef.current, {
        xPercent: -25,
        opacity: 0,
      })
      .from(
        imageRef.current,
        {
          scale: 0.99,
          opacity: 0,
          xPercent: 2,
        },
        '<',
      )
      .from(topCircleRef.current, {
        scale: 0.5,
        opacity: 0,
        ease: 'back',
      })
      .from(bottomCircleRef.current, {
        scale: 0.5,
        opacity: 0,
        ease: 'back',
      });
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
            <Picture
              className={s.image}
              src={`${basePath}/img/avatar-big`}
              extensions={[Ext.WEBP, Ext.PNG]}
              size={[1080]}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
