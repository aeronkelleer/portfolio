import { gsap, useGSAP } from '@/lib/gsap';
import { RefObject } from 'react';

export const useAnimation = (refs: {
  sectionRef: RefObject<HTMLElement | null>;
  headingRef: RefObject<HTMLHeadingElement | null>;
  textRef: RefObject<HTMLDivElement | null>;
  projectsButtonRef: RefObject<HTMLDivElement | null>;
  cvButtonRef: RefObject<HTMLDivElement | null>;
  imageRef: RefObject<HTMLDivElement | null>;
  topCircleRef: RefObject<HTMLDivElement | null>;
  bottomCircleRef: RefObject<HTMLDivElement | null>;
}) => {
  useGSAP(() => {
    gsap
      .timeline({
        defaults: {
          duration: 0.3,
          ease: 'power2.out',
        },
      })
      .to(refs.sectionRef.current, {
        autoAlpha: 1,
      })
      .from(refs.headingRef.current, {
        xPercent: -25,
        opacity: 0,
      })
      .from(refs.textRef.current, {
        xPercent: -25,
        opacity: 0,
      })
      .from(refs.projectsButtonRef.current, {
        xPercent: -25,
        opacity: 0,
      })
      .from(refs.cvButtonRef.current, {
        xPercent: -25,
        opacity: 0,
      })
      .from(
        refs.imageRef.current,
        {
          scale: 0.99,
          opacity: 0,
          xPercent: 2,
        },
        '<',
      )
      .from(refs.topCircleRef.current, {
        scale: 0.5,
        opacity: 0,
        ease: 'back',
      })
      .from(refs.bottomCircleRef.current, {
        scale: 0.5,
        opacity: 0,
        ease: 'back',
      });
  });
};
