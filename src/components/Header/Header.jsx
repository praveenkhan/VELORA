import { useEffect, useRef, useState } from 'react'
import { BRAND, NAV_LINKS } from '../../constants/siteContent'
import {
  AccountIcon,
  BagIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  VeloraBrandMark,
} from '../icons/Icons'
import './Header.css'

const DESKTOP_BREAKPOINT = 900

function Header({
  activeNav = 'home',
  onSelectNav,
  bagCount = 0,
  onAccountClick,
  onBagClick,
  onSearchSubmit,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchInputRef = useRef(null)
  const mobileCloseBtnRef = useRef(null)
  const menuToggleBtnRef = useRef(null)
  const mobileDrawerRef = useRef(null)

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus()
    }
  }, [isSearchOpen])

  useEffect(() => {
    if (isMobileMenuOpen) {
      mobileCloseBtnRef.current?.focus()
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (isMobileMenuOpen) {
          setIsMobileMenuOpen(false)
          menuToggleBtnRef.current?.focus()
        }
        setIsSearchOpen(false)
        return
      }

      if (event.key === 'Tab' && isMobileMenuOpen && mobileDrawerRef.current) {
        const focusables = mobileDrawerRef.current.querySelectorAll(
          'a[href], button:not([disabled])',
        )
        if (focusables.length === 0) return

        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= DESKTOP_BREAKPOINT) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const isAccountActive =
    activeNav === 'login' ||
    activeNav === 'signup' ||
    activeNav === 'profile' ||
    activeNav === 'orders' ||
    activeNav === 'account-settings'

  const handleNavClick = (event, itemId) => {
    event.preventDefault()
    document.body.style.overflow = ''
    setIsMobileMenuOpen(false)
    onSelectNav?.(itemId)
  }

  const handleToggleSearch = () => {
    setIsMobileMenuOpen(false)
    setIsSearchOpen((prev) => !prev)
  }

  const handleToggleMobileMenu = () => {
    setIsSearchOpen(false)
    setIsMobileMenuOpen((prev) => !prev)
  }

  const handleSearchFormSubmit = (event) => {
    event.preventDefault()
    const trimmed = searchQuery.trim()
    onSearchSubmit?.(trimmed)
    setIsSearchOpen(false)
  }

  const handleAccountAction = () => {
    document.body.style.overflow = ''
    setIsMobileMenuOpen(false)
    onAccountClick?.()
  }

  const handleBagAction = () => {
    document.body.style.overflow = ''
    setIsMobileMenuOpen(false)
    onBagClick?.()
  }

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <a
            href="#home"
            className="site-header__logo"
            aria-label={`${BRAND.name} — ${BRAND.tagline}`}
            onClick={(event) => handleNavClick(event, 'home')}
          >
            <VeloraBrandMark className="site-header__logo-mark" />
            <span className="site-header__logo-text">{BRAND.name}</span>
          </a>

          <nav className="site-header__nav" aria-label="Primary navigation">
            <ul className="site-header__nav-list">
              {NAV_LINKS.map((item) => {
                const isActive = activeNav === item.id
                return (
                  <li key={item.id} className="site-header__nav-item">
                    <a
                      href={item.href}
                      className={`site-header__nav-link${
                        isActive ? ' is-active' : ''
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(event) => handleNavClick(event, item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className={`site-header__icon-btn${isSearchOpen ? ' is-active' : ''}`}
              aria-label={isSearchOpen ? 'Close search' : 'Search'}
              aria-expanded={isSearchOpen}
              aria-controls="header-search-bar"
              onClick={handleToggleSearch}
            >
              <SearchIcon />
            </button>

            <button
              type="button"
              className={`site-header__icon-btn${
                isAccountActive ? ' is-active' : ''
              }`}
              aria-label="Account"
              aria-current={isAccountActive ? 'page' : undefined}
              onClick={handleAccountAction}
            >
              <AccountIcon />
            </button>

            <button
              type="button"
              className={`site-header__icon-btn site-header__bag-btn${
                activeNav === 'cart' ? ' is-active' : ''
              }`}
              aria-label={`Shopping bag (${bagCount} items)`}
              aria-current={activeNav === 'cart' ? 'page' : undefined}
              onClick={handleBagAction}
            >
              <BagIcon />
              <span className="site-header__bag-count" aria-hidden="true">
                {bagCount}
              </span>
            </button>

            <button
              ref={menuToggleBtnRef}
              type="button"
              className="site-header__icon-btn site-header__menu-btn"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={handleToggleMobileMenu}
            >
              {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {isSearchOpen && (
          <div
            id="header-search-bar"
            className="site-header__search-bar"
            role="search"
          >
            <form
              className="site-header__search-form"
              onSubmit={handleSearchFormSubmit}
            >
              <SearchIcon className="site-header__search-icon" />
              <label htmlFor="velora-search-input" className="sr-only">
                Search VELORA essentials
              </label>
              <input
                ref={searchInputRef}
                id="velora-search-input"
                type="search"
                className="site-header__search-input"
                placeholder="Search hoodies, outerwear, denim, everyday essentials..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="site-header__search-clear"
                  onClick={() => setSearchQuery('')}
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                className="site-header__search-close"
                aria-label="Close search bar"
                onClick={() => setIsSearchOpen(false)}
              >
                <CloseIcon />
              </button>
            </form>
          </div>
        )}
      </header>

      {isMobileMenuOpen && (
        <div
          className="mobile-drawer-backdrop"
          aria-hidden="true"
          onClick={() => {
            setIsMobileMenuOpen(false)
            menuToggleBtnRef.current?.focus()
          }}
        />
      )}

      <div
        ref={mobileDrawerRef}
        id="mobile-navigation-drawer"
        className={`mobile-drawer${isMobileMenuOpen ? ' is-open' : ''}`}
        role={isMobileMenuOpen ? 'dialog' : undefined}
        aria-modal={isMobileMenuOpen ? 'true' : undefined}
        aria-label="Mobile navigation"
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mobile-drawer__top">
          <span className="mobile-drawer__label">{BRAND.edition}</span>
          <button
            ref={mobileCloseBtnRef}
            type="button"
            className="site-header__icon-btn"
            aria-label="Close menu"
            tabIndex={isMobileMenuOpen ? 0 : -1}
            onClick={() => {
              setIsMobileMenuOpen(false)
              menuToggleBtnRef.current?.focus()
            }}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="mobile-drawer__nav" aria-label="Mobile navigation links">
          <ul className="mobile-drawer__list">
            {NAV_LINKS.map((item, index) => {
              const isActive = activeNav === item.id
              return (
                <li key={item.id} className="mobile-drawer__item">
                  <a
                    href={item.href}
                    className={`mobile-drawer__link${
                      isActive ? ' is-active' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                    onClick={(event) => handleNavClick(event, item.id)}
                  >
                    <span className="mobile-drawer__index">0{index + 1}</span>
                    <span className="mobile-drawer__link-label">
                      {item.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mobile-drawer__footer">
          <p className="mobile-drawer__tagline">{BRAND.tagline}</p>
          <div className="mobile-drawer__utility">
            <button
              type="button"
              className="mobile-drawer__utility-btn"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              onClick={handleToggleSearch}
            >
              <SearchIcon />
              <span>Search</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer__utility-btn${
                isAccountActive ? ' is-active' : ''
              }`}
              aria-current={isAccountActive ? 'page' : undefined}
              tabIndex={isMobileMenuOpen ? 0 : -1}
              onClick={handleAccountAction}
            >
              <AccountIcon />
              <span>Account</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header
