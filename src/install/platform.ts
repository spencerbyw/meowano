/** Which set of install steps fits this browser. Each has its steps in ./guides.ts. */
export type GuideId =
  | 'iphoneSafari27'
  | 'iphoneSafari26'
  | 'iphoneSafari'
  | 'ipadSafari'
  | 'iosChrome'
  | 'iosOther'
  | 'iosInApp'
  | 'androidChrome'
  | 'androidSamsung'
  | 'androidFirefox'
  | 'androidEdge'
  | 'androidInApp'
  | 'macSafari'
  | 'desktopChrome'
  | 'desktopEdge'
  | 'desktopFirefox'
  | 'unsupported'

export interface Platform {
  guide: GuideId
  /** A phone or tablet, with a home screen (rather than a computer). */
  mobile: boolean
}

type Nav = Pick<Navigator, 'userAgent' | 'maxTouchPoints'>

/**
 * Apps that open links in a browser of their own, which can't add to the home screen.
 * GSA is the Google app on iPhone; "; wv)" is any Android app's built-in web view.
 */
const IN_APP =
  /FBAN|FBAV|FB_IAB|Instagram|Barcelona|Messenger|Line\/|MicroMessenger|Snapchat|Pinterest|LinkedInApp|TikTok|BytedanceWebview|musical_ly|Twitter|GSA\/|; wv\)/i

/**
 * Works out the browser from its user agent. There's no better signal for "where is
 * the menu", and a wrong guess only shows steps for a similar browser.
 */
export function detectPlatform(nav: Nav = navigator): Platform {
  const ua = nav.userAgent
  const touch = nav.maxTouchPoints > 1
  // iPads say they're Macs, but no Mac has a touch screen.
  const ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch)
  if (ipad || /iPhone|iPod/.test(ua)) return { guide: iosGuide(ua, ipad), mobile: true }
  // Chrome on big Android tablets asks for desktop sites, so it says it's Linux.
  if (/Android/.test(ua) || (/X11; Linux/.test(ua) && touch)) {
    return { guide: androidGuide(ua), mobile: true }
  }
  return { guide: desktopGuide(ua), mobile: false }
}

function iosGuide(ua: string, ipad: boolean): GuideId {
  // Web views inside apps leave out "Safari/", which every real browser has.
  if (IN_APP.test(ua) || !/Safari\//.test(ua)) return 'iosInApp'
  if (/CriOS/.test(ua)) return 'iosChrome'
  if (/FxiOS|EdgiOS|OPiOS|OPT\/|OPX\/|DuckDuckGo|Ddg\/|Brave|YaBrowser/.test(ua)) {
    return 'iosOther'
  }
  if (ipad) return 'ipadSafari'
  // Safari's own version: the "iPhone OS" one is frozen at 18 from iOS 26 on.
  const version = safariVersion(ua)
  if (version >= 27) return 'iphoneSafari27'
  if (version >= 26) return 'iphoneSafari26'
  return 'iphoneSafari'
}

function androidGuide(ua: string): GuideId {
  if (IN_APP.test(ua)) return 'androidInApp'
  if (/SamsungBrowser/.test(ua)) return 'androidSamsung'
  if (/Firefox/.test(ua)) return 'androidFirefox'
  if (/EdgA?\//.test(ua)) return 'androidEdge'
  return 'androidChrome'
}

function desktopGuide(ua: string): GuideId {
  // Firefox only installs web apps on Windows, from version 143.
  if (/Firefox/.test(ua)) {
    const version = Number(/Firefox\/(\d+)/.exec(ua)?.[1] ?? 0)
    return /Windows/.test(ua) && version >= 143 ? 'desktopFirefox' : 'unsupported'
  }
  if (/Edg\//.test(ua)) return 'desktopEdge'
  if (/OPR\//.test(ua)) return 'unsupported'
  if (/Chrome\//.test(ua)) return 'desktopChrome'
  // "Add to Dock" came with Safari 17 (macOS Sonoma).
  if (/Macintosh/.test(ua) && safariVersion(ua) >= 17) return 'macSafari'
  return 'unsupported'
}

function safariVersion(ua: string) {
  return Number(/Version\/(\d+)/.exec(ua)?.[1] ?? 0)
}
