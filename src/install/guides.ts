import {
  IconApps,
  IconAppWindow,
  IconCheck,
  IconChevronDown,
  IconDots,
  IconDotsVertical,
  IconDownload,
  IconExternalLink,
  IconMenu2,
  IconSquarePlus,
  IconUpload,
  type Icon,
} from '@tabler/icons-react'
import type { Resources } from '../i18n/en'
import type { GuideId } from './platform'

type Install = Resources['install']

interface Step {
  /** Drawn like the button to look for. */
  icon: Icon
  text: keyof Install['steps']
}

interface Guide {
  steps: Step[]
  note?: keyof Install['notes']
  /** For browsers that can't install: offer the link, to paste into one that can. */
  copyLink?: boolean
}

const share: Step = { icon: IconUpload, text: 'share' }
const viewMore: Step = { icon: IconChevronDown, text: 'viewMore' }
const addToHome: Step = { icon: IconSquarePlus, text: 'addToHome' }
const add: Step = { icon: IconCheck, text: 'add' }

export const GUIDES: Record<GuideId, Guide> = {
  iphoneSafari27: {
    steps: [{ icon: IconMenu2, text: 'pageMenu' }, viewMore, addToHome, add],
    note: 'shareShowing',
  },
  iphoneSafari26: {
    steps: [{ icon: IconDots, text: 'more' }, viewMore, addToHome, add],
    note: 'shareShowing',
  },
  iphoneSafari: { steps: [share, addToHome, add], note: 'scrollDown' },
  ipadSafari: {
    steps: [{ icon: IconUpload, text: 'shareTop' }, addToHome, add],
    note: 'ipadMore',
  },
  iosChrome: {
    steps: [{ icon: IconUpload, text: 'shareTop' }, addToHome, add],
    note: 'trySafari',
  },
  iosOther: {
    steps: [{ icon: IconUpload, text: 'shareOrMenu' }, addToHome, add],
    note: 'trySafari',
  },
  iosInApp: {
    steps: [
      { icon: IconDots, text: 'inAppMenu' },
      { icon: IconExternalLink, text: 'openInSafari' },
      { icon: IconSquarePlus, text: 'openGuideAgain' },
    ],
    note: 'inApp',
    copyLink: true,
  },
  androidChrome: {
    steps: [
      { icon: IconDotsVertical, text: 'browserMenu' },
      { icon: IconSquarePlus, text: 'chromeInstall' },
      { icon: IconCheck, text: 'confirmInstall' },
    ],
  },
  androidSamsung: {
    steps: [
      { icon: IconMenu2, text: 'samsungMenu' },
      { icon: IconSquarePlus, text: 'samsungAdd' },
      { icon: IconCheck, text: 'add' },
    ],
  },
  androidFirefox: {
    steps: [
      { icon: IconDotsVertical, text: 'browserMenu' },
      { icon: IconSquarePlus, text: 'firefoxInstall' },
      { icon: IconCheck, text: 'firefoxAdd' },
    ],
  },
  androidEdge: {
    steps: [
      { icon: IconMenu2, text: 'edgeMenu' },
      { icon: IconSquarePlus, text: 'edgeAdd' },
      { icon: IconCheck, text: 'confirmInstall' },
    ],
  },
  androidInApp: {
    steps: [
      { icon: IconDotsVertical, text: 'inAppMenu' },
      { icon: IconExternalLink, text: 'openInBrowser' },
      { icon: IconSquarePlus, text: 'openGuideAgain' },
    ],
    note: 'inApp',
    copyLink: true,
  },
  macSafari: {
    steps: [
      { icon: IconAppWindow, text: 'macFile' },
      { icon: IconSquarePlus, text: 'macDock' },
      { icon: IconCheck, text: 'macAdd' },
    ],
  },
  desktopChrome: {
    steps: [
      { icon: IconDotsVertical, text: 'desktopMenu' },
      { icon: IconDownload, text: 'chromeDesktopInstall' },
      { icon: IconCheck, text: 'desktopConfirm' },
    ],
  },
  desktopEdge: {
    steps: [
      { icon: IconDots, text: 'desktopMenu' },
      { icon: IconApps, text: 'edgeDesktopInstall' },
      { icon: IconCheck, text: 'desktopConfirm' },
    ],
  },
  desktopFirefox: {
    steps: [
      { icon: IconAppWindow, text: 'firefoxDesktop' },
      { icon: IconCheck, text: 'firefoxPin' },
    ],
  },
  unsupported: { steps: [], note: 'unsupported', copyLink: true },
}
