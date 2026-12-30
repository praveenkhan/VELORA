import { useEffect, useRef, useState } from 'react'
import BestSellers from './components/BestSellers/BestSellers'
import BrandStory from './components/BrandStory/BrandStory'
import FeaturedCollections from './components/FeaturedCollections/FeaturedCollections'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import NewArrivals from './components/NewArrivals/NewArrivals'
import Newsletter from './components/Newsletter/Newsletter'
import StatusNotice from './components/StatusNotice/StatusNotice'
import {
  PRODUCT_SIZES,
  getProductById,
  resolveCanonicalProductId,
} from './data/catalog'
import AboutPage from './pages/About/AboutPage'
import AccountSettingsPage from './pages/Account/AccountSettingsPage'
import LoginPage from './pages/Account/LoginPage'
import OrdersPage from './pages/Account/OrdersPage'
import ProfilePage from './pages/Account/ProfilePage'
import SignUpPage from './pages/Account/SignUpPage'
import CartPage from './pages/Cart/CartPage'
import CheckoutPage from './pages/Checkout/CheckoutPage'
import ContactPage from './pages/Contact/ContactPage'
import MensCollectionPage from './pages/MensCollection/MensCollectionPage'
import ProductDetailsPage from './pages/ProductDetails/ProductDetailsPage'
import WomensCollectionPage from './pages/WomensCollection/WomensCollectionPage'
import {
  ROUTES,
  getProductPath,
  getRoutePath,
  parseRoute,
} from './utils/router'
import { scrollToSection } from './utils/scrollToSection'
import './App.css'

const HEADER_NAV_IDS = new Set(['home', 'men', 'women', 'new-arrivals'])
const PAGE_ROUTE_IDS = new Set([
  'men',
  'women',
  'cart',
  'checkout',
  'login',
  'signup',
  'profile',
  'orders',
  'account-settings',
  'about',
  'contact',
])

const PAGE_TITLES = {
  home: 'VELORA — Everyday Style. Elevated.',
  men: "MEN'S COLLECTION — VELORA",
  women: "WOMEN'S COLLECTION — VELORA",
  cart: 'SHOPPING BAG — VELORA',
  checkout: 'CHECKOUT — VELORA',
  login: 'LOG IN — VELORA',
  signup: 'SIGN UP — VELORA',
  profile: 'MY PROFILE — VELORA',
  orders: 'MY ORDERS — VELORA',
  'account-settings': 'ACCOUNT SETTINGS — VELORA',
  about: 'ABOUT US — VELORA',
  contact: 'CONTACT US — VELORA',
}

function getActiveNavForRoute(route) {
  if (route.page === 'men') return 'men'
  if (route.page === 'women') return 'women'
  if (route.page === 'cart') return 'cart'
  if (route.page === 'checkout') return 'checkout'
  if (route.page === 'login') return 'login'
  if (route.page === 'signup') return 'signup'
  if (route.page === 'profile') return 'profile'
  if (route.page === 'orders') return 'orders'
  if (route.page === 'account-settings') return 'account-settings'
  if (route.page === 'about') return 'about'
  if (route.page === 'contact') return 'contact'
  if (route.page === 'product') {
    const product = getProductById(route.productId)
    if (product?.collection === 'women') return 'women'
    if (product?.collection === 'men') return 'men'
  }
  return 'home'
}

function parseCheckoutIntent(rawState) {
  if (rawState?.checkoutMode !== 'buy-now' || !rawState.buyNowItem) {
    return { mode: 'cart', item: null }
  }

  const candidate = rawState.buyNowItem
  const canonicalId = resolveCanonicalProductId(candidate.id)
  const catalogProduct = getProductById(canonicalId)
  const size = typeof candidate.size === 'string' ? candidate.size.trim() : ''
  const quantity = Math.max(0, Math.floor(Number(candidate.quantity) || 0))

  if (!catalogProduct || !PRODUCT_SIZES.includes(size) || quantity < 1) {
    return { mode: 'buy-now', item: null }
  }

  return {
    mode: 'buy-now',
    item: {
      id: canonicalId,
      name: catalogProduct.name,
      price: Number(catalogProduct.price) || 0,
      size,
      quantity,
    },
  }
}

function mergeCartItem(items, nextItem) {
  const existingIndex = items.findIndex(
    (item) => item.id === nextItem.id && item.size === nextItem.size,
  )
  if (existingIndex === -1) {
    return [...items, nextItem]
  }
  return items.map((item, idx) =>
    idx === existingIndex
      ? { ...item, quantity: item.quantity + nextItem.quantity }
      : item,
  )
}

function App() {
  const [currentRoute, setCurrentRoute] = useState(() => parseRoute())
  const [activeNav, setActiveNav] = useState(() =>
    getActiveNavForRoute(parseRoute()),
  )
  const [cartItems, setCartItems] = useState([])
  const [checkoutIntent, setCheckoutIntent] = useState(() => {
    const initialRoute = parseRoute()
    if (initialRoute.page !== 'checkout') {
      return { mode: 'cart', item: null }
    }
    const historyState =
      typeof window !== 'undefined' ? window.history?.state : null
    return parseCheckoutIntent(historyState)
  })
  const [statusMessage, setStatusMessage] = useState('')
  const cartItemsRef = useRef(cartItems)
  const noticeTimerRef = useRef(null)
  const pendingScrollRef = useRef(null)

  const bagCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const activeCheckoutMode = checkoutIntent.mode
  const activeCheckoutItems =
    activeCheckoutMode === 'buy-now'
      ? checkoutIntent.item
        ? [checkoutIntent.item]
        : []
      : cartItems
  const selectedProduct =
    currentRoute.page === 'product'
      ? getProductById(currentRoute.productId)
      : null

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        window.clearTimeout(noticeTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const handlePopState = (event) => {
      const nextRoute = parseRoute()
      setCurrentRoute(nextRoute)
      setActiveNav(getActiveNavForRoute(nextRoute))
      if (nextRoute.page === 'checkout') {
        const nextHistoryState = event.state ?? window.history?.state ?? null
        setCheckoutIntent(parseCheckoutIntent(nextHistoryState))
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  useEffect(() => {
    if (currentRoute.page === 'product') {
      document.title = selectedProduct
        ? `${selectedProduct.name} — VELORA`
        : 'Product Not Found — VELORA'
      return undefined
    }

    document.title = PAGE_TITLES[currentRoute.page] ?? PAGE_TITLES.home

    if (currentRoute.page === 'home' && pendingScrollRef.current) {
      const targetId = pendingScrollRef.current
      pendingScrollRef.current = null
      const frameId = window.requestAnimationFrame(() => {
        scrollToSection(targetId)
      })
      return () => {
        window.cancelAnimationFrame(frameId)
      }
    }
    return undefined
  }, [currentRoute, selectedProduct])

  const showNotice = (message) => {
    setStatusMessage(message)
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current)
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setStatusMessage('')
    }, 3400)
  }

  const handleDismissNotice = () => {
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current)
    }
    setStatusMessage('')
  }

  const handleNavigate = (targetId) => {
    if (PAGE_ROUTE_IDS.has(targetId)) {
      const isCheckoutTarget = targetId === 'checkout'
      if (isCheckoutTarget) {
        setCheckoutIntent({ mode: 'cart', item: null })
      }
      const nextRoute = { page: targetId, productId: null }
      const historyPayload = isCheckoutTarget
        ? { ...nextRoute, checkoutMode: 'cart', buyNowItem: null }
        : nextRoute

      if (
        parseRoute().page !== targetId ||
        (isCheckoutTarget && window.history?.state?.checkoutMode === 'buy-now')
      ) {
        window.history?.pushState?.(historyPayload, '', getRoutePath(targetId))
      }
      setCurrentRoute(nextRoute)
      setActiveNav(getActiveNavForRoute(nextRoute))
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    if (HEADER_NAV_IDS.has(targetId)) {
      setActiveNav(targetId)
    } else {
      setActiveNav('home')
    }

    if (currentRoute.page !== 'home') {
      pendingScrollRef.current = targetId
      const homeRoute = { page: 'home', productId: null }
      window.history?.pushState?.(homeRoute, '', ROUTES.home)
      setCurrentRoute(homeRoute)
      return
    }

    scrollToSection(targetId)
  }

  const handleSelectProduct = (product) => {
    if (!product?.id) return
    const canonicalId = resolveCanonicalProductId(product.id)
    const nextRoute = { page: 'product', productId: canonicalId }
    const nextPath = getProductPath(canonicalId)
    if (window.location.pathname !== nextPath) {
      window.history?.pushState?.(nextRoute, '', nextPath)
    }
    setCurrentRoute(nextRoute)
    setActiveNav(getActiveNavForRoute(nextRoute))
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const handleBuyNow = (product, options = {}) => {
    const rawId = options.productId || product?.id
    const size = typeof options.size === 'string' ? options.size.trim() : ''
    if (!rawId || !PRODUCT_SIZES.includes(size)) return

    const canonicalId = resolveCanonicalProductId(rawId)
    const catalogProduct = getProductById(canonicalId)
    const quantity = Math.max(1, Math.floor(Number(options.quantity) || 1))
    const directItem = {
      id: canonicalId,
      name: catalogProduct?.name || product?.name || 'Item',
      price: Number(catalogProduct?.price ?? product?.price) || 0,
      size,
      quantity,
    }

    const checkoutRoute = { page: 'checkout', productId: null }
    const historyPayload = {
      ...checkoutRoute,
      checkoutMode: 'buy-now',
      buyNowItem: directItem,
    }

    handleDismissNotice()
    setCheckoutIntent({ mode: 'buy-now', item: directItem })
    window.history?.pushState?.(historyPayload, '', ROUTES.checkout)
    setCurrentRoute(checkoutRoute)
    setActiveNav('checkout')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const handleAddToBag = (product, options = {}) => {
    const rawId = options.productId || product?.id
    if (!rawId) return

    const canonicalId = resolveCanonicalProductId(rawId)
    const size = options.size || 'M'
    const quantity = Math.max(1, Number(options.quantity) || 1)
    const nextItem = {
      id: canonicalId,
      name: product?.name || 'Item',
      price: Number(product?.price) || 0,
      size,
      quantity,
    }

    const nextCart = mergeCartItem(cartItemsRef.current, nextItem)
    cartItemsRef.current = nextCart
    setCartItems(nextCart)

    const nextCount = nextCart.reduce((total, item) => total + item.quantity, 0)
    showNotice(
      nextItem.name
        ? `Added ${quantity} × ${nextItem.name} (${size}) to bag (${nextCount} in bag).`
        : `Shopping bag updated (${nextCount} items).`,
    )
  }

  const handleRemoveFromBag = (itemId, size) => {
    const removedItem = cartItemsRef.current.find(
      (item) => item.id === itemId && item.size === size,
    )
    const nextCart = cartItemsRef.current.filter(
      (item) => !(item.id === itemId && item.size === size),
    )
    cartItemsRef.current = nextCart
    setCartItems(nextCart)

    if (removedItem) {
      const nextCount = nextCart.reduce(
        (total, item) => total + item.quantity,
        0,
      )
      showNotice(
        `Removed ${removedItem.name} (${removedItem.size}) from bag (${nextCount} in bag).`,
      )
    }
  }

  const handleCollectionCta = (collectionId) => {
    handleNavigate(collectionId)
  }

  const handleAccountClick = () => {
    handleNavigate('login')
  }

  const handleBagClick = () => {
    handleNavigate('cart')
  }

  const handleSearchSubmit = (query) => {
    if (query) {
      showNotice(`Search preview for "${query}" — catalog filter not connected.`)
    }
  }

  const handleDiscoverStory = () => {
    handleNavigate('about')
  }

  const handleFooterPlaceholder = (label) => {
    showNotice(`${label} is a placeholder destination in this preview.`)
  }

  const renderMainContent = () => {
    if (currentRoute.page === 'men') {
      return (
        <MensCollectionPage
          onAddToBag={handleAddToBag}
          onNavigateHome={() => handleNavigate('home')}
          onSelectProduct={handleSelectProduct}
        />
      )
    }

    if (currentRoute.page === 'women') {
      return (
        <WomensCollectionPage
          onAddToBag={handleAddToBag}
          onNavigateHome={() => handleNavigate('home')}
          onSelectProduct={handleSelectProduct}
        />
      )
    }

    if (currentRoute.page === 'product') {
      return (
        <ProductDetailsPage
          key={selectedProduct?.id || currentRoute.productId}
          product={selectedProduct}
          onAddToBag={handleAddToBag}
          onBuyNow={handleBuyNow}
          onNavigate={handleNavigate}
          onSelectProduct={handleSelectProduct}
        />
      )
    }

    if (currentRoute.page === 'cart') {
      return (
        <CartPage
          cartItems={cartItems}
          onNavigate={handleNavigate}
          onSelectProduct={handleSelectProduct}
          onRemoveItem={handleRemoveFromBag}
          onCheckout={() => handleNavigate('checkout')}
        />
      )
    }

    if (currentRoute.page === 'checkout') {
      return (
        <CheckoutPage
          key={activeCheckoutMode}
          cartItems={cartItems}
          checkoutItems={activeCheckoutItems}
          checkoutMode={activeCheckoutMode}
          onNavigate={handleNavigate}
          onSelectProduct={handleSelectProduct}
          onValidationSuccess={(details) =>
            showNotice(
              `Checkout details validated for ${details.fullName}. Payment and order submission will be connected in the next step.`,
            )
          }
        />
      )
    }

    if (currentRoute.page === 'login') {
      return (
        <LoginPage
          onNavigate={handleNavigate}
          onValidationSuccess={showNotice}
        />
      )
    }

    if (currentRoute.page === 'signup') {
      return (
        <SignUpPage
          onNavigate={handleNavigate}
          onValidationSuccess={showNotice}
        />
      )
    }

    if (currentRoute.page === 'profile') {
      return (
        <ProfilePage onNavigate={handleNavigate} onDemoAction={showNotice} />
      )
    }

    if (currentRoute.page === 'orders') {
      return (
        <OrdersPage
          onNavigate={handleNavigate}
          onSelectProduct={handleSelectProduct}
        />
      )
    }

    if (currentRoute.page === 'account-settings') {
      return (
        <AccountSettingsPage
          onNavigate={handleNavigate}
          onDemoAction={showNotice}
        />
      )
    }

    if (currentRoute.page === 'about') {
      return <AboutPage onNavigate={handleNavigate} />
    }

    if (currentRoute.page === 'contact') {
      return (
        <ContactPage onNavigate={handleNavigate} onDemoSubmit={showNotice} />
      )
    }

    return (
      <>
        <Hero onSelectCollection={handleNavigate} />
        <FeaturedCollections onSelectCollection={handleCollectionCta} />
        <NewArrivals
          onAddToBag={handleAddToBag}
          onSelectProduct={handleSelectProduct}
        />
        <BestSellers
          onAddToBag={handleAddToBag}
          onSelectProduct={handleSelectProduct}
        />
        <BrandStory onDiscoverClick={handleDiscoverStory} />
        <Newsletter />
      </>
    )
  }

  return (
    <div id="home" className="velora-app">
      <Header
        activeNav={activeNav}
        onSelectNav={handleNavigate}
        bagCount={bagCount}
        onAccountClick={handleAccountClick}
        onBagClick={handleBagClick}
        onSearchSubmit={handleSearchSubmit}
      />
      <main className="velora-main">{renderMainContent()}</main>
      <Footer
        onSelectNav={handleNavigate}
        onPlaceholderClick={handleFooterPlaceholder}
      />
      <StatusNotice message={statusMessage} onDismiss={handleDismissNotice} />
    </div>
  )
}

export default App
