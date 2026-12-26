import { IconSquarePlus, IconX } from '@tabler/icons-react'
import { useTranslation } from 'react-i18next'
import { platform, useCanInstall, useInstall } from '../../install/store'
import styles from './InstallInvite.module.css'

/**
 * The start screen's small invitation to add Kiano to the home screen, on phones and
 * tablets. Gone for good once closed; the guide is still in settings.
 */
export function InstallInvite({ className }: { className?: string }) {
  const { t } = useTranslation()
  const canInstall = useCanInstall()
  const { dismissed, dismiss, install } = useInstall()
  if (!platform.mobile || !canInstall || dismissed) return null

  return (
    <div className={[styles.invite, className].filter(Boolean).join(' ')}>
      <button type="button" className={styles.open} onClick={install}>
        <IconSquarePlus size={20} aria-hidden="true" className={styles.icon} />
        {t('install.titleHome')}
      </button>
      <button
        type="button"
        className={styles.close}
        aria-label={t('install.dismiss')}
        onClick={dismiss}
      >
        <IconX size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
