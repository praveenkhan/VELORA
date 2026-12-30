export const ROUTES = {
  home: '/',
  men: '/men',
  women: '/women',
  cart: '/cart',
  checkout: '/checkout',
  login: '/login',
  signup: '/signup',
  profile: '/profile',
  orders: '/orders',
  accountSettings: '/account-settings',
  about: '/about',
  contact: '/contact',
  productPrefix: '/product/',
}

export function getProductPath(productId) {
  return `${ROUTES.productPrefix}${encodeURIComponent(productId)}`
}

const PAGE_PATHS = {
  home: ROUTES.home,
  men: ROUTES.men,
  women: ROUTES.women,
  cart: ROUTES.cart,
  checkout: ROUTES.checkout,
  login: ROUTES.login,
  signup: ROUTES.signup,
  profile: ROUTES.profile,
  orders: ROUTES.orders,
  'account-settings': ROUTES.accountSettings,
  about: ROUTES.about,
  contact: ROUTES.contact,
}

export function getRoutePath(pageId) {
  return PAGE_PATHS[pageId] || ROUTES.home
}

export function parseRoute(pathname = window.location.pathname) {
  const normalized = pathname.replace(/\/+$/, '') || '/'

  if (normalized === ROUTES.men) {
    return { page: 'men', productId: null }
  }

  if (normalized === ROUTES.women) {
    return { page: 'women', productId: null }
  }

  if (normalized === ROUTES.cart) {
    return { page: 'cart', productId: null }
  }

  if (normalized === ROUTES.checkout) {
    return { page: 'checkout', productId: null }
  }

  if (normalized === ROUTES.login) {
    return { page: 'login', productId: null }
  }

  if (normalized === ROUTES.signup) {
    return { page: 'signup', productId: null }
  }

  if (normalized === ROUTES.profile) {
    return { page: 'profile', productId: null }
  }

  if (normalized === ROUTES.orders) {
    return { page: 'orders', productId: null }
  }

  if (normalized === ROUTES.accountSettings) {
    return { page: 'account-settings', productId: null }
  }

  if (normalized === ROUTES.about) {
    return { page: 'about', productId: null }
  }

  if (normalized === ROUTES.contact) {
    return { page: 'contact', productId: null }
  }

  if (normalized.startsWith(ROUTES.productPrefix)) {
    const rawId = normalized.slice(ROUTES.productPrefix.length)
    if (rawId) {
      try {
        return { page: 'product', productId: decodeURIComponent(rawId) }
      } catch {
        return { page: 'product', productId: rawId }
      }
    }
  }

  return { page: 'home', productId: null }
}

export function getPageFromPath(pathname = window.location.pathname) {
  return parseRoute(pathname).page
}
