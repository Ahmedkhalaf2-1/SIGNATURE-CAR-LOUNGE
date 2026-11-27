import { useEffect, useRef, useState } from 'react'
import { CheckIcon, CopyIcon } from './Icons'
import { SHORT_NATIONAL_ADDRESS } from '../../data/location'
import { useI18n } from '../../i18n'

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to the legacy path (e.g. permission denied)
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}

/**
 * "Short Address" label over the JEJB7490 code, with a copy button. The code sits in an LTR <bdi> so it never reorders
 * on Arabic pages; copy feedback is announced through a polite live region.
 */
export function CopyShortAddress({ className }: { className?: string }) {
  const { t } = useI18n()
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onCopy = async () => {
    const ok = await copyText(SHORT_NATIONAL_ADDRESS)
    setState(ok ? 'copied' : 'failed')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2200)
  }

  return (
    <div className={className ? `short-address ${className}` : 'short-address'}>
      <span className="short-address-text">
        <span className="short-address-label">{t('Short Address')}</span>
        <bdi dir="ltr" className="short-address-code">
          {SHORT_NATIONAL_ADDRESS}
        </bdi>
      </span>
      <button
        type="button"
        className="short-address-copy"
        onClick={onCopy}
        aria-label={t('Copy short address JEJB7490')}
        title={t('Copy short address JEJB7490')}
      >
        {state === 'copied' ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
      </button>
      <span className="short-address-status" role="status" aria-live="polite">
        {state === 'copied' ? t('Copied') : state === 'failed' ? t('Copy failed') : ''}
      </span>
    </div>
  )
}
