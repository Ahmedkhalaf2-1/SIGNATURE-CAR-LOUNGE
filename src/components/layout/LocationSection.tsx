import { AddressCodeIcon, ArrowIcon, NavigateIcon, PinIcon } from '../common/Icons'
import { CopyShortAddress } from '../common/CopyShortAddress'
import { MAPS_DIRECTIONS_URL, mapsEmbedUrl } from '../../data/location'
import { useI18n } from '../../i18n'

/**
 * "Visit us" band rendered on every page directly above the global footer (after each page's closing CTA):
 * address and directions on the start side (~40%), the embedded Google Map on the end side (~60%).
 */
export function LocationSection() {
  const { t, locale } = useI18n()

  return (
    <section className="visit" aria-labelledby="visit-title">
      <div className="container visit-grid">
        <div className="visit-copy">
          <span className="visit-eyebrow">{t('VISIT US')}</span>
          <h2 id="visit-title">
            {t('Find')} <bdi>{t('Signature Car Lounge')}</bdi>
          </h2>

          <div className="visit-row">
            <span className="visit-icon" aria-hidden="true">
              <PinIcon size={22} />
            </span>
            <address className="visit-address">
              <strong>
                <bdi>{t('Signature Car Lounge')}</bdi> — {t('Jeddah')}
              </strong>
              <span>{t('King Abdulaziz Rd')}</span>
              <span>{t('Al Murjan District')}</span>
              <span>{t('Jeddah 23715')}</span>
              <span>{t('Saudi Arabia')}</span>
            </address>
          </div>

          <div className="visit-row visit-row--code">
            <span className="visit-icon" aria-hidden="true">
              <AddressCodeIcon size={22} />
            </span>
            <CopyShortAddress className="visit-short" />
          </div>

          <a
            className="cta visit-cta"
            href={MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('Get directions to Signature Car Lounge in Google Maps (opens in a new tab)')}
          >
            <NavigateIcon size={20} />
            <span>{t('GET DIRECTIONS')}</span>
            <ArrowIcon />
          </a>
        </div>

        <div className="visit-map">
          <iframe
            src={mapsEmbedUrl(locale, 2200)}
            title={t('Map showing the address of Signature Car Lounge in Jeddah')}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
