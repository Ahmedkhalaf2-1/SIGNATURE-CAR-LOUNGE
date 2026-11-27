import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { ArrowIcon, InstagramIcon } from '../common/Icons'
import { IMAGES } from '../../lib/assets'
import { INSTAGRAM_URL, ROUTES, SERVICES } from '../../data/site'
import { useI18n } from '../../i18n'

const EXPLORE = [
  { to: ROUTES.about, label: 'About Us' },
  { to: ROUTES.services, label: 'Our Services' },
  { to: ROUTES.cars, label: 'Cars for Sale' },
  { to: ROUTES.experience, label: 'The Experience' },
  { to: ROUTES.gallery, label: 'Gallery' },
  { to: ROUTES.faq, label: 'FAQs' },
]

export function Footer() {
  const { t } = useI18n()
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col footer-col--brand">
              <Link className="footer-brand" to={ROUTES.home} aria-label={t('Signature Car Lounge home')}>
                <img src={IMAGES.logo} alt={t('Signature Car Lounge logo')} loading="lazy" />
                <span className="kicker">SIGNATURE CAR LOUNGE</span>
              </Link>
              <h3>
                {t('Designed to')}
                <br />
                {t('be remembered.')}
              </h3>
              <p>{t('Automotive care, elevated to an art form.')}</p>
              <div className="footer-social">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('Follow Signature Car Lounge on Instagram')}
                  title="Instagram"
                >
                  <InstagramIcon size={44} />
                </a>
              </div>
            </div>
            <nav className="footer-col footer-col--explore" aria-label={t('Explore')}>
              <h4>{t('Explore')}</h4>
              {EXPLORE.map((l, i) => (
                <Fragment key={l.to}>
                  {i > 0 && <br />}
                  <Link to={l.to}>{t(l.label)}</Link>
                </Fragment>
              ))}
            </nav>
            <nav className="footer-col footer-col--services" aria-label={t('Services')}>
              <h4>{t('Services')}</h4>
              {SERVICES.map((s, i) => (
                <Fragment key={s.key}>
                  {i > 0 && <br />}
                  <Link to={s.path}>{t(s.label)}</Link>
                </Fragment>
              ))}
            </nav>
            <div className="footer-col footer-col--connect">
              <h4>{t('Connect')}</h4>
              <p>{t('Your next great drive begins with a conversation.')}</p>
              <Link className="underline-link" to={ROUTES.contact}>
                {t('Get in touch')} <ArrowIcon />
              </Link>
              <address className="footer-location">
                <span>{t('Building 7490, King Abdulaziz Rd')}</span>
                <span>{t('Al Murjan District')}</span>
                <span>{t('Jeddah 23715')}</span>
                <span>{t('Saudi Arabia')}</span>
              </address>
            </div>
          </div>
          <div className="copyright">
            <span>© 2026 {t('Signature Car Lounge')}</span>
            <span>
              <Link to={ROUTES.privacy}>{t('Privacy Information')}</Link> · <Link to={ROUTES.terms}>{t('Booking Information')}</Link>
            </span>
            <span>{t('Automotive artistry. Unmistakably Signature.')}</span>
          </div>
        </div>
      </footer>
    </>
  )
}
