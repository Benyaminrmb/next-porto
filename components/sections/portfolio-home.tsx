import Link from 'next/link'
import Image from 'next/image'
import {ArrowDownRight, ArrowUpRight} from 'lucide-react'
import {IconBrandGithub, IconBrandTelegram, IconBrandYoutube} from '@tabler/icons-react'
import type {PortfolioData} from '@/lib/data'
import {HeroAtmosphere} from '@/components/ui/hero-atmosphere'
import {CallWaveScene} from '@/components/ui/call-wave-scene'

export function PortfolioHome({data, locale}: {data: PortfolioData; locale: string}) {
  const fa = locale === 'fa'
  return (
    <main className="personal-home">
      <header className="personal-header shell">
        <Link className="personal-mark" href={`/${locale}`} aria-label={fa ? 'خانه' : 'Home'}><Image src="/benyamin-mark.png" alt="" width={44} height={44} priority /></Link>
        <nav className="personal-nav" aria-label={fa ? 'ناوبری اصلی' : 'Main navigation'}>
          <a className="is-current" href={`/${locale}`}>{fa ? 'خانه' : 'Home'}</a>
          <a href="#about">{fa ? 'درباره من' : 'About'}</a>
          <a href="#building">{fa ? 'پروژه ها' : 'Building'}</a>
          <a href="#contact">{fa ? 'ارتباط' : 'Contact'}</a>
        </nav>
        <div className="personal-actions">
          <Link className="resume-nav-link" href={`/${locale}/resume`}>{fa ? 'رزومه' : 'Resume'} <ArrowUpRight size={16}/></Link>
          <span className="nav-rule" aria-hidden="true" />
          <div className="locale-switch" aria-label={fa ? 'زبان' : 'Language'}>
            <Link aria-current={!fa ? 'page' : undefined} href="/en">EN</Link>
            <Link aria-current={fa ? 'page' : undefined} href="/fa">فا</Link>
          </div>
        </div>
      </header>
      <div className="personal-atmosphere-flow" aria-hidden="true"><HeroAtmosphere /><HeroAtmosphere /><HeroAtmosphere /></div>
      <section className="personal-hero" aria-labelledby="hero-title">
        <div className="hero-coordinate" aria-hidden="true">35.6892° N<br/>51.3890° E</div>
        <div className="hero-code" aria-hidden="true">const me = {'{'}<br/>&nbsp; engineering: true,<br/>&nbsp; curiosity: true,<br/>&nbsp; building: true<br/>{'}'}</div>
        <div className="hero-center" dir={fa ? 'rtl' : 'ltr'}>
          <span className="hero-flourish" aria-hidden="true" />
          <p className="hero-eyebrow">{fa ? 'بنیامین بوالحسنی' : 'BENYAMIN BOLHASSANI'}</p>
          <h1 id="hero-title">{fa ? <>سلام، من<br/><em>بنیامینم</em></> : <>A mind in<br className="hero-mobile-break"/> <em>progress</em><span className="title-period">.</span></>}</h1>
          <p className="hero-deck">{fa ? <>مهندسی، کنجکاوی و هنرِ<br className="hero-desktop-break"/> بهتر به کار انداختن چیزها.</> : <>Engineering, curiosity, and the art of<br className="hero-desktop-break"/> making things work better.</>}</p>
          <div className="hero-actions">
            <a className="hero-button hero-button-primary" href="#about">{fa ? 'درباره من' : 'A little about me'} <ArrowUpRight size={18}/></a>
            <a className="hero-button hero-button-secondary" href="#building">{fa ? 'پدید و کالسا' : 'Meet Padid & Callsa'}</a>
          </div>
        </div>
        <a className="hero-scroll" href="#about">{fa ? 'بیشتر' : 'A little further'} <ArrowDownRight size={15}/></a>
      </section>
      <section className="home-story shell" id="about" aria-labelledby="story-title" dir={fa ? 'rtl' : 'ltr'}>
        <div className="section-index"><span>{fa ? 'کمی درباره من' : 'A little about me'}</span></div>
        <div className="story-copy">
          <p className="section-kicker">{fa ? 'سلام، من بنیامینم.' : "Hey, I'm Benyamin."}</p>
          <h2 id="story-title">{fa ? 'فقط کد نوشتن نیست که برام جذابه.' : 'I’m interested in more than writing code.'}</h2>
          <div className="about-prose">{fa ? <><p>حدود هفت سال است که مهندس نرم افزارم. چیزی که بیشتر از کد نوشتن برام جذابه، فهمیدن مسئله و پیدا کردن راهیه که واقعا کار کنه.</p><p>این روزها کنار کارم، روی پدید و کالسا کار می کنم. دوست دارم این دو پروژه به محصول های مستقلی تبدیل بشن که به درد آدم ها و کسب و کارها بخورن.</p><p>هنوز هم یاد می گیرم و چیزهای تازه رو امتحان می کنم. مسیرم رو هم کم کم پیدا می کنم.</p></> : <><p>I’m a software engineer with around seven years of experience building software, solving problems, and turning ideas into working products.</p><p>I’m curious about how things work, how they can be improved, and what happens when engineering meets creativity.</p><p>These days, alongside my professional work, I’m building Padid and Callsa — two projects that reflect my interest in creating meaningful, independent software products.</p><p>I’m still learning, experimenting, and figuring things out along the way.</p></>}</div>
          <Link className="text-arrow" href={`/${locale}/resume`}>{fa ? 'رزومه حرفه ای' : 'Professional résumé'} <ArrowUpRight size={16}/></Link>
        </div>
        <div className="story-aside" aria-hidden="true"><span>35° 41′ 21″ N</span><span>TEHRAN · IRAN</span><i /></div>
      </section>
      <section className="home-building" id="building" aria-labelledby="building-title" dir={fa ? 'rtl' : 'ltr'}>
        <div className="shell building-inner">
          <div className="section-heading-row"><div><p className="section-kicker">{fa ? 'پروژه های مستقل' : 'Personal projects'}</p><h2 id="building-title">{fa ? 'پدید و کالسا' : 'Padid & Callsa.'}</h2></div></div>
          <div className="featured-builds" dir={fa ? 'rtl' : 'ltr'}>
            <article className="featured-build featured-build-padid"><div className="build-logo-tile padid-logo-tile"><Image src="/padid-symbol.png" alt={fa ? 'نشان پدید' : 'Padid symbol'} width={512} height={512} /></div><div className="build-copy"><p className="build-status"><i/> {fa ? 'در حال شکل گیری' : 'In development'}</p><h3>{fa ? 'پدید' : 'Padid'}<span>01</span></h3><p>{fa ? 'پدید برایم جایی است تا مهندسی نرم افزار و خلاقیت را کنار هم بگذارم و برای نیازهای واقعی کسب و کارها محصول و راه حل بسازم.' : 'Padid is a software development initiative I’m shaping around thoughtful digital products and software solutions for real business needs. It brings together engineering, creativity, and practical product thinking.'}</p><a className="build-project-link" href="https://bypadid.ir" target="_blank" rel="noreferrer">bypadid.ir <span aria-hidden="true">↗</span></a></div><div className="build-orbit" aria-hidden="true"><span/><span/><span/></div></article>
            <article className="featured-build featured-build-callsa"><div className="build-logo-tile callsa-logo-tile"><Image src="/callsa-eye.svg" alt={fa ? 'نشان چشم کالسا' : 'Callsa eye mark'} width={48} height={48} /></div><div className="build-copy"><p className="build-status"><i/> {fa ? 'در حال توسعه' : 'In development'}</p><h3>{fa ? 'کالسا' : 'Callsa'}<span>02</span></h3><p>{fa ? 'کالسا را توسعه می دهم تا کسب و کارها گفت و گو با مشتریان را بهتر بفهمند. تمرکزش روی تحلیل تماس ها، سنجش کیفیت گفت و گو و پیدا کردن نکته های به درد بخور برای تیم هاست.' : 'Callsa helps businesses better understand conversations with their customers. It focuses on analyzing calls, evaluating call quality, and finding useful insights for teams.'}</p></div><CallWaveScene locale={locale}/></article>
          </div>
        </div>
      </section>
      <section className="home-now shell" id="mindset" aria-labelledby="now-title" dir={fa ? 'rtl' : 'ltr'}>
        <div className="section-index"><span>{fa ? 'نگاه من' : 'How I think'}</span></div>
        <div className="now-content"><p className="section-kicker">{fa ? 'فراتر از کدنویسی' : 'Beyond writing code'}</p><h2 id="now-title">{fa ? 'اول سعی می کنم مسئله را خوب بفهمم.' : 'Understand the problem before reaching for a solution.'}</h2><p className="mindset-copy">{fa ? 'قبل از اینکه دنبال راه حل بگردم، سعی می کنم مسئله را بفهمم. به معماری نرم افزار، تجربه کاربری و محصولاتی علاقه دارم که در استفاده روزمره قابل اعتماد و نگهداری شان راحت باشد. تکنولوژی برایم وسیله است، نه هدف.' : 'I enjoy understanding problems before choosing solutions. I’m interested in software architecture, product thinking, user experience, and building systems that are practical, reliable, and maintainable. For me, technology is a means to create something useful, not the end goal itself.'}</p></div>
      </section>
      <section className="home-contact" id="contact" dir={fa ? 'rtl' : 'ltr'}><div className="shell contact-inner"><p className="section-kicker">{fa ? 'ارتباط' : 'Contact'}</p><h2>{fa ? 'در ارتباط باشیم.' : "Let's connect."}</h2><p className="contact-invitation">{fa ? 'اگر دوست داری گپی بزنیم یا سوالی داری، خوشحال می شوم برام بنویسی.' : 'If something here resonates, or you’d simply like to talk, I’d be glad to hear from you.'}</p><a className="email-link" dir="ltr" href={`mailto:${data.contact.email}`}>{data.contact.email} <ArrowUpRight size={17}/></a><div className="social-links"><a href="https://t.me/benyaminrmb" target="_blank" rel="noreferrer"><IconBrandTelegram size={17} aria-hidden="true"/> Telegram</a><a href="https://ble.ir/benyaminrmb" target="_blank" rel="noreferrer">Bale</a><a href="https://eitaa.com/benyaminrmb" target="_blank" rel="noreferrer">Eitaa</a><a href="https://github.com/benyaminrmb" target="_blank" rel="noreferrer"><IconBrandGithub size={17} aria-hidden="true"/> GitHub</a><a href="https://www.youtube.com/@benyaminrmb" target="_blank" rel="noreferrer"><IconBrandYoutube size={17} aria-hidden="true"/> YouTube</a></div><p className="social-handle">{fa ? 'همه جا با نام کاربری' : 'Find me as'} <strong>benyaminrmb</strong></p></div></section>
      <footer className="personal-footer" dir={fa ? 'rtl' : 'ltr'}><div className="shell footer-inner"><Link className="personal-mark" href={`/${locale}`} aria-label={fa ? 'خانه' : 'Home'}><Image src="/benyamin-mark.png" alt="" width={28} height={28}/></Link><p>{fa ? 'کنجکاو و در حال یادگیری.' : 'Curious, always learning.'}</p><div className="footer-meta"><span>© {new Date().getFullYear()} Benyamin Bolhassani</span><span>Tehran</span></div><div className="footer-locale"><Link href="/en">EN</Link><span>·</span><Link href="/fa">FA</Link></div></div></footer>
    </main>
  )
}
