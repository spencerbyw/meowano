import { IconCheck, IconCopy, IconX } from '@tabler/icons-react'
import { Dialog } from 'radix-ui'
import { useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { GUIDES } from '../../install/guides'
import { platform, useInstall } from '../../install/store'
import { Button3D } from '../ui/Button3D'
import styles from './InstallGuide.module.css'

/** How to add Kiano to the home screen (or dock, or desktop) in the browser at hand. */
export function InstallGuide() {
  const { t } = useTranslation()
  const { guideOpen, setGuideOpen } = useInstall()
  const { steps, note, copyLink } = GUIDES[platform.guide]

  return (
    <Dialog.Root open={guideOpen} onOpenChange={setGuideOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.sheet}>
          <header className={styles.header}>
            <img src="/pwa-192x192.png" alt="" className={styles.appIcon} />
            <div className={styles.heading}>
              <Dialog.Title className={styles.title}>
                {t(platform.mobile ? 'install.titleHome' : 'install.titleComputer')}
              </Dialog.Title>
              <Dialog.Description className={styles.muted}>
                {t('install.why')}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button3D
                variant="ghost"
                size="sm"
                className={styles.close}
                aria-label={t('install.close')}
              >
                <IconX size={22} aria-hidden="true" />
              </Button3D>
            </Dialog.Close>
          </header>

          {steps.length > 0 && (
            <ol className={styles.steps}>
              {steps.map(({ icon: Icon, text }) => (
                <li key={text} className={styles.step}>
                  <span className={styles.stepIcon} aria-hidden="true">
                    <Icon size={24} />
                  </span>
                  <span>
                    <Trans
                      i18nKey={`install.steps.${text}`}
                      components={{ b: <strong /> }}
                    />
                  </span>
                </li>
              ))}
            </ol>
          )}

          {note && (
            <p className={styles.muted}>
              <Trans i18nKey={`install.notes.${note}`} components={{ b: <strong /> }} />
            </p>
          )}
          {copyLink && <CopyLink />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function CopyLink() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin)
      setCopied(true)
    } catch {
      // Not allowed in some apps' browsers; the steps above still work.
    }
  }

  return (
    <Button3D variant="secondary" size="sm" onClick={() => void copy()}>
      {copied ? (
        <IconCheck size={20} aria-hidden="true" />
      ) : (
        <IconCopy size={20} aria-hidden="true" />
      )}
      <span aria-live="polite">{t(copied ? 'install.copied' : 'install.copyLink')}</span>
    </Button3D>
  )
}
