import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePageAnimations(containerRef, depKey) {
  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Page entrance fade/rise
        const enterEls = root.querySelectorAll('[data-page-enter="true"]')
        if (enterEls.length) {
          gsap.fromTo(
            enterEls,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          )
        }

        // Directional wipe reveal + vertical parallax on page & section images
        const wipeEls = root.querySelectorAll(
          '[data-page-wipe="true"], [data-wipe-reveal="true"]'
        )
        wipeEls.forEach((el, idx) => {
          const isTopHero = idx === 0 && el.hasAttribute('data-page-wipe')
          gsap.fromTo(
            el,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.9,
              delay: isTopHero ? 0.1 : 0,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
              scrollTrigger: isTopHero
                ? undefined
                : {
                    trigger: el,
                    start: 'top 86%',
                    once: true,
                  },
            }
          )

          const innerImg = el.querySelector(
            '[data-page-parallax="true"], [data-parallax-img="true"]'
          )
          if (innerImg) {
            gsap.fromTo(
              innerImg,
              { yPercent: -7 },
              {
                yPercent: 7,
                ease: 'none',
                scrollTrigger: {
                  trigger: el,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            )
          }
        })

        // Team discipline pills on About page
        const teamPills = root.querySelectorAll('[data-team-pill="true"]')
        if (teamPills.length) {
          gsap.from(teamPills, {
            x: 24,
            opacity: 0,
            duration: 0.5,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '#about',
              start: 'top 80%',
              once: true,
            },
          })
        }

        // Pillar rows on Why Us page
        const pillarRows = root.querySelectorAll('[data-pillar-row="true"]')
        if (pillarRows.length) {
          gsap.from(pillarRows, {
            x: -20,
            opacity: 0,
            duration: 0.55,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '#why-us',
              start: 'top 80%',
              once: true,
            },
          })
        }
      }, root)

      const t = window.setTimeout(() => ScrollTrigger.refresh(), 260)
      return () => {
        window.clearTimeout(t)
        ctx.revert()
      }
    })

    return () => mm.revert()
  }, [containerRef, depKey])
}
