import { ArrowUpRight, Download, Eye, Github, Linkedin } from 'lucide-react'
import { cvFiles, profile } from '../config/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { BASE, navigate } from '../lib/router.jsx'
import SectionHeading from './SectionHeading.jsx'

const channels = [
  {
    key: 'github',
    value: 'github.com/yussyafridayusfi',
    href: profile.links.github,
    icon: Github,
  },
  {
    key: 'linkedin',
    value: 'linkedin.com/in/yussyafridacr',
    href: profile.links.linkedin,
    icon: Linkedin,
  },
]

export default function ContactSection() {
  const { lang, t } = useLanguage()

  return (
    <section
      id="contact"
      className="snap-section py-10 md:py-14"
      tabIndex={0}
      aria-label={t.nav.contact}
    >
      <div className="shell">
        <SectionHeading index={t.contact.index} id={t.contact.label} title={t.contact.title} />

        <div className="grid gap-x-12 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-md text-[0.975rem] text-muted">{t.contact.body}</p>

            <div className="mt-6 flex flex-col items-start gap-4">
              <a
                href={`mailto:${profile.links.email}?subject=${encodeURIComponent(t.contact.subject)}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-bg transition-opacity hover:opacity-85"
              >
                {t.contact.emailCta}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <button
                  type="button"
                  onClick={() => navigate('/cv')}
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                >
                  <Eye size={15} aria-hidden="true" />
                  {t.contact.showCv}
                </button>

                <a
                  href={`${BASE}${cvFiles[lang] ?? cvFiles.en}`}
                  download
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                >
                  <Download size={15} aria-hidden="true" />
                  {t.contact.downloadCv}
                </a>
              </div>
            </div>
          </div>

          <ul className="md:col-span-7 md:border-l md:border-rule md:pl-12">
            {channels.map(({ key, value, href, icon: Icon }) => (
              <li key={key} className="border-b border-rule last:border-0">
                <a
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noreferrer noopener'}
                  className="group flex items-center justify-between gap-6 py-4"
                >
                  <span>
                    <span className="eyebrow block">{t.contact.labels[key]}</span>
                    <span className="mt-1 block font-mono text-sm text-ink group-hover:text-accent">
                      {value}
                    </span>
                  </span>
                  <Icon size={16} aria-hidden="true" className="text-subtle group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
