'use strict';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mobileLayout = matchMedia('(max-width: 48rem)');
const header = document.querySelector('.site-header');

function observeVisibility(element, onChange) {
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
        onChange(true);
        return;
    }
    new IntersectionObserver(([entry]) => onChange(entry.isIntersecting)).observe(element);
}

function setupMenu() {
    const menu = document.querySelector('.mobile-menu');
    const toggle = document.querySelector('.menu-toggle');
    const close = menu?.querySelector('.menu-close');
    if (!header || !toggle || !close || typeof menu.showModal !== 'function') return;

    header.classList.add('has-menu');
    function reconcileLayout() {
        if (!mobileLayout.matches && menu.open) menu.close();
        toggle.hidden = !mobileLayout.matches;
    }

    toggle.addEventListener('click', () => {
        menu.showModal();
        document.documentElement.classList.add('menu-open');
        toggle.setAttribute('aria-expanded', 'true');
    });

    close.addEventListener('click', () => menu.close());
    menu.addEventListener('close', () => {
        document.documentElement.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
    });

    menu.addEventListener('click', (event) => {
        const link = event.target.closest('a');
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const fragment = link.getAttribute('href');
        menu.close();
        document.documentElement.classList.remove('menu-open');
        if (fragment.startsWith('#')) {
            requestAnimationFrame(() => document.getElementById(fragment.slice(1))?.focus({ preventScroll: true }));
        }
    });

    mobileLayout.addEventListener('change', reconcileLayout);
    reconcileLayout();
}

function setupVideo() {
    const video = document.querySelector('.hero-video');
    const button = document.querySelector('#video-toggle');
    if (!video || !button) return;

    let visible = false;
    let wantsPlayback = !reducedMotion.matches && !navigator.connection?.saveData;

    function syncPlayback() {
        if (video.hidden) return;
        if (!visible || !wantsPlayback || document.hidden) {
            video.pause();
            return;
        }
        if (!video.hasAttribute('src')) video.src = video.dataset.src;
        video.muted = true;
        video.play().catch((error) => {
            if (error.name === 'AbortError') return;
            wantsPlayback = false;
            button.textContent = 'Play video';
        });
    }

    button.hidden = false;
    button.addEventListener('click', () => {
        wantsPlayback = video.paused;
        syncPlayback();
    });
    video.addEventListener('play', () => { button.textContent = 'Pause video'; });
    video.addEventListener('pause', () => { button.textContent = 'Play video'; });
    video.addEventListener('error', () => {
        video.hidden = true;
        button.hidden = true;
    });
    document.addEventListener('visibilitychange', syncPlayback);
    reducedMotion.addEventListener('change', ({ matches }) => {
        if (matches) {
            wantsPlayback = false;
            syncPlayback();
        }
    });
    observeVisibility(video.closest('.hero'), (inView) => {
        visible = inView;
        syncPlayback();
    });
}

function setupMarquee() {
    const marquee = document.querySelector('.marquee');
    const button = document.querySelector('#marquee-toggle');
    if (!marquee || !button) return;

    function syncMotionPreference() {
        marquee.classList.toggle('is-running', !reducedMotion.matches);
        button.hidden = reducedMotion.matches;
    }

    observeVisibility(marquee, (visible) => marquee.classList.toggle('is-visible', visible));
    reducedMotion.addEventListener('change', syncMotionPreference);
    button.addEventListener('click', () => {
        const paused = marquee.classList.toggle('is-paused');
        button.textContent = paused ? 'Resume ticker' : 'Pause ticker';
    });
    syncMotionPreference();
}

function setupImages() {
    document.querySelectorAll('img[data-fallback]').forEach((image) => {
        function useFallback() {
            const fallback = image.dataset.fallback;
            if (fallback) {
                delete image.dataset.fallback;
                image.src = fallback;
            } else {
                image.hidden = true;
            }
        }

        image.addEventListener('error', useFallback);
        if (image.complete && image.naturalWidth === 0) useFallback();
    });
}

function setupCursor() {
    const dot = document.querySelector('.cursor-dot');
    const glow = document.querySelector('.cursor-glow');
    if (!dot || !glow) return;

    const pointer = matchMedia('(hover: hover) and (pointer: fine)');
    let frame = 0;
    let x = 0;
    let y = 0;
    let overControl = false;

    function hide() {
        cancelAnimationFrame(frame);
        frame = 0;
        dot.classList.remove('is-visible', 'is-link');
        glow.classList.remove('is-visible');
    }

    function move(event) {
        if (event.pointerType !== 'mouse' || document.documentElement.classList.contains('menu-open')) {
            hide();
            return;
        }
        x = event.clientX;
        y = event.clientY;
        overControl = Boolean(event.target.closest('a, button'));
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            const position = `translate3d(${x}px, ${y}px, 0)`;
            dot.style.transform = position;
            glow.style.transform = position;
            dot.classList.toggle('is-link', overControl);
            dot.classList.add('is-visible');
            glow.classList.add('is-visible');
        });
    }

    function syncCursor() {
        const enabled = pointer.matches && !reducedMotion.matches;
        dot.hidden = glow.hidden = !enabled;
        if (enabled) {
            document.addEventListener('pointermove', move, { passive: true });
            document.documentElement.addEventListener('pointerleave', hide);
            window.addEventListener('blur', hide);
        } else {
            hide();
            document.removeEventListener('pointermove', move);
            document.documentElement.removeEventListener('pointerleave', hide);
            window.removeEventListener('blur', hide);
        }
    }

    pointer.addEventListener('change', syncCursor);
    reducedMotion.addEventListener('change', syncCursor);
    syncCursor();
}

function animatePhoneLayout(gsap) {
    const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
    entrance.fromTo('.hero h1 span', { y: 14, clipPath: 'inset(0 0 24%)' }, {
        y: 0, clipPath: 'inset(0 0 0%)', duration: .58, stagger: .075,
        clearProps: 'transform,clipPath'
    }).from('.hero h2, .hero-copy > p:last-child, .hero-actions', {
        y: 7, duration: .36, stagger: .05, clearProps: 'transform'
    }, '-=.34');

    gsap.to('.hero-copy', {
        y: -10,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 55%', scrub: .3 }
    });

    gsap.utils.toArray('.about .section-title, .facilities .section-title').forEach((title) => {
        gsap.from(title, {
            y: 12,
            duration: .55,
            ease: 'power2.out',
            scrollTrigger: { trigger: title, start: 'top 90%', once: true }
        });
    });
}

function setupScrollEffects() {
    const { gsap, ScrollTrigger } = window;
    if (!gsap || !ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    const animationMedia = gsap.matchMedia();
    animationMedia.add({
        mobile: '(max-width: 48rem)',
        phone: '(max-width: 36rem)',
        motion: '(prefers-reduced-motion: no-preference)'
    }, ({ conditions }) => {
        if (!conditions.motion) return;
        const compactLayout = conditions.mobile;

        if (conditions.phone) animatePhoneLayout(gsap);
        else gsap.from('.hero h1 span, .hero h2, .hero-actions', {
            y: compactLayout ? 12 : 22,
            stagger: .055,
            duration: .48,
            ease: 'power2.out',
            clearProps: 'transform'
        });

        gsap.utils.toArray('.about-images figure, .facility-media').forEach((media) => {
            const trigger = media.closest('.facility') ?? media.parentElement;
            if (conditions.phone && trigger.classList.contains('facility')) {
                ScrollTrigger.create({
                    trigger, start: 'center 76%', end: 'center 36%',
                    toggleClass: 'is-in-view',
                    onKill: () => trigger.classList.remove('is-in-view')
                });
            }
            const mask = conditions.phone ? 'inset(0 0 8% 0)' : 'inset(6% 0 0)';
            gsap.fromTo(media, { clipPath: mask }, {
                clipPath: conditions.phone ? 'inset(0 0 0% 0)' : 'inset(0% 0 0)',
                ease: 'none',
                scrollTrigger: { trigger, start: 'top 98%', end: 'top 63%', scrub: true }
            });
            const image = media.querySelector('img');
            if (!image) return;
            const travel = conditions.phone ? 2.5 : compactLayout ? 3 : 4;
            gsap.fromTo(image, { yPercent: -travel, scale: 1.12 }, {
                yPercent: travel,
                ease: 'none',
                scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: conditions.phone ? .25 : true }
            });
        });

        gsap.from('.testimonial blockquote', {
            y: compactLayout ? 10 : 22,
            ease: 'none',
            scrollTrigger: { trigger: '.testimonial', start: 'top 92%', end: 'top 63%', scrub: true }
        });
    });

    if (document.readyState === 'complete') ScrollTrigger.refresh();
    else window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

setupImages();
setupMenu();
setupVideo();
setupMarquee();
setupCursor();
setupScrollEffects();

if (header) {
    const syncHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 16);
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();
}
