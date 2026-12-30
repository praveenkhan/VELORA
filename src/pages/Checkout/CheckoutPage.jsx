import { useRef, useState } from 'react'
import { ArrowRightIcon, BagIcon } from '../../components/icons/Icons'
import { getProductById } from '../../data/catalog'
import { getProductPath } from '../../utils/router'
import './CheckoutPage.css'

const EMAIL_PATTERN = /^[^\s@]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/
const PHONE_ALLOWED_PATTERN = /^[+]?[\d\s().-]+$/

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
}

const CUSTOMER_FIELDS = [
  {
    id: 'fullName',
    label: 'Full Name',
    type: 'text',
    autoComplete: 'name',
    placeholder: 'Alex Mercer',
    span: 'full',
  },
  {
    id: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'alex@example.com',
  },
  {
    id: 'phone',
    label: 'Phone Number',
    type: 'tel',
    autoComplete: 'tel',
    placeholder: '+1 555 014 8920',
  },
]

const SHIPPING_FIELDS = [
  {
    id: 'address',
    label: 'Address',
    type: 'text',
    autoComplete: 'street-address',
    placeholder: '240 Mercer Street, Apt 4B',
    span: 'full',
  },
  {
    id: 'city',
    label: 'City',
    type: 'text',
    autoComplete: 'address-level2',
    placeholder: 'New York',
  },
  {
    id: 'state',
    label: 'State / Region',
    type: 'text',
    autoComplete: 'address-level1',
    placeholder: 'NY',
  },
  {
    id: 'postalCode',
    label: 'Postal Code',
    type: 'text',
    autoComplete: 'postal-code',
    placeholder: '10012',
  },
  {
    id: 'country',
    label: 'Country',
    type: 'text',
    autoComplete: 'country-name',
    placeholder: 'United States',
  },
]

const ALL_FIELDS = [...CUSTOMER_FIELDS, ...SHIPPING_FIELDS]

function validateCheckoutValues(values) {
  const nextErrors = {}

  for (const field of ALL_FIELDS) {
    const trimmed = values[field.id].trim()
    if (!trimmed) {
      nextErrors[field.id] = `${field.label} is required.`
      continue
    }

    if (field.id === 'email' && !EMAIL_PATTERN.test(trimmed)) {
      nextErrors[field.id] = 'Please enter a valid email address.'
      continue
    }

    if (field.id === 'phone') {
      const digitCount = trimmed.replace(/\D/g, '').length
      if (!PHONE_ALLOWED_PATTERN.test(trimmed) || digitCount < 7) {
        nextErrors[field.id] = 'Please enter a valid phone number.'
      }
    }
  }

  return nextErrors
}

function CheckoutPage({
  cartItems = [],
  checkoutItems,
  checkoutMode = 'cart',
  onNavigate,
  onSelectProduct,
  onValidationSuccess,
}) {
  const [formValues, setFormValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [isValidated, setIsValidated] = useState(false)
  const inputRefs = useRef({})

  const sourceItems = checkoutItems ?? cartItems
  const activeItems = Array.isArray(sourceItems)
    ? sourceItems.filter(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          item.id.length > 0 &&
          Number(item.quantity) > 0 &&
          Number(item.price) >= 0,
      )
    : []

  const isDirectBuy = checkoutMode === 'buy-now'
  const directItem = isDirectBuy ? activeItems[0] || null : null
  const directCatalogProduct = directItem
    ? getProductById(directItem.id)
    : null

  const totalCount = activeItems.reduce((sum, item) => sum + item.quantity, 0)
  const cartSubtotal = activeItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const orderTotal = cartSubtotal

  const handleReturnToDirectProduct = (event) => {
    if (directCatalogProduct && directItem && onSelectProduct) {
      handleProductClick(event, directCatalogProduct, directItem.id)
      return
    }
    handleNavClick(event, 'home')
  }

  const handleNavClick = (event, targetId) => {
    event.preventDefault()
    onNavigate?.(targetId)
  }

  const handleProductClick = (event, product, itemId) => {
    if (!product || !onSelectProduct) return
    event.preventDefault()
    onSelectProduct({ ...product, id: itemId })
  }

  const handleFieldChange = (fieldId, value) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }))
    if (errors[fieldId]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[fieldId]
        return updated
      })
    }
    if (isValidated) {
      setIsValidated(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validateCheckoutValues(formValues)
    setErrors(nextErrors)

    const firstInvalidField = ALL_FIELDS.find((field) => nextErrors[field.id])
    if (firstInvalidField) {
      setIsValidated(false)
      inputRefs.current[firstInvalidField.id]?.focus()
      return
    }

    const trimmedDetails = Object.fromEntries(
      ALL_FIELDS.map((field) => [field.id, formValues[field.id].trim()]),
    )
    setFormValues(trimmedDetails)
    setIsValidated(true)
    onValidationSuccess?.(trimmedDetails)
  }

  const renderFieldGroup = (fields) => (
    <div className="checkout-grid">
      {fields.map((field) => {
        const errorMessage = errors[field.id]
        const inputId = `checkout-${field.id}`
        const errorId = `${inputId}-error`

        return (
          <div
            key={field.id}
            className={`checkout-field${
              field.span === 'full' ? ' checkout-field--full' : ''
            }`}
          >
            <label htmlFor={inputId} className="checkout-field__label">
              <span>{field.label}</span>
              <span className="checkout-field__required" aria-hidden="true">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </label>

            <input
              ref={(node) => {
                inputRefs.current[field.id] = node
              }}
              id={inputId}
              name={field.id}
              type={field.type}
              required
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              value={formValues[field.id]}
              onChange={(event) =>
                handleFieldChange(field.id, event.target.value)
              }
              aria-required="true"
              aria-invalid={Boolean(errorMessage)}
              aria-describedby={errorMessage ? errorId : undefined}
              className={`checkout-field__input${
                errorMessage ? ' is-invalid' : ''
              }`}
            />

            {errorMessage && (
              <p
                id={errorId}
                className="checkout-field__error"
                role="alert"
              >
                {errorMessage}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )

  return (
    <div className="checkout-page">
      <section
        className="checkout-section"
        aria-labelledby="checkout-page-heading"
      >
        <div className="checkout-container">
          <nav className="checkout-breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              className="checkout-breadcrumb__link"
              onClick={(event) => handleNavClick(event, 'home')}
            >
              Home
            </a>
            <span className="checkout-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            {isDirectBuy && directItem ? (
              <a
                href={getProductPath(directItem.id)}
                className="checkout-breadcrumb__link"
                onClick={handleReturnToDirectProduct}
              >
                {directItem.name}
              </a>
            ) : (
              <a
                href="/cart"
                className="checkout-breadcrumb__link"
                onClick={(event) => handleNavClick(event, 'cart')}
              >
                Shopping Bag
              </a>
            )}
            <span className="checkout-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="checkout-breadcrumb__current">
              Checkout
            </span>
          </nav>

          <header className="checkout-header">
            <div className="checkout-header__main">
              <div className="checkout-eyebrow">
                <span className="checkout-eyebrow__accent" aria-hidden="true" />
                <span>{isDirectBuy ? 'Direct Purchase' : 'Order Details'}</span>
              </div>
              <h1 id="checkout-page-heading" className="checkout-title">
                CHECKOUT
              </h1>
            </div>

            <div className="checkout-header__meta">
              <span className="checkout-header__dot" aria-hidden="true" />
              <span>
                {totalCount} {totalCount === 1 ? 'ITEM' : 'ITEMS'}
              </span>
            </div>
          </header>

          {activeItems.length === 0 ? (
            <div
              className="checkout-empty"
              role="region"
              aria-label="Empty checkout notice"
            >
              <div className="checkout-empty__icon-wrap" aria-hidden="true">
                <BagIcon className="checkout-empty__icon" />
                <span className="checkout-empty__icon-dot" />
              </div>

              <h2 className="checkout-empty__title">
                {isDirectBuy
                  ? 'NO DIRECT PURCHASE SELECTED'
                  : 'YOUR BAG IS EMPTY'}
              </h2>
              <p className="checkout-empty__copy">
                {isDirectBuy
                  ? 'Your quick-buy selection is unavailable or was reset. Choose an item and size to buy now, or review your shopping bag.'
                  : 'Add essentials to your shopping bag before continuing to checkout.'}
              </p>

              <div className="checkout-empty__actions">
                <a
                  href="/cart"
                  className="checkout-empty__btn checkout-empty__btn--primary"
                  onClick={(event) => handleNavClick(event, 'cart')}
                >
                  <span>{isDirectBuy ? 'VIEW SHOPPING BAG' : 'RETURN TO BAG'}</span>
                  <ArrowRightIcon className="checkout-empty__btn-icon" />
                </a>

                <a
                  href="/"
                  className="checkout-empty__btn"
                  onClick={(event) => handleNavClick(event, 'home')}
                >
                  <span>CONTINUE SHOPPING</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="checkout-layout">
              <form
                className="checkout-form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Checkout shipping and contact details"
              >
                <fieldset className="checkout-panel">
                  <legend className="sr-only">Customer Information</legend>
                  <div className="checkout-panel__header">
                    <span className="checkout-panel__step" aria-hidden="true">
                      01
                    </span>
                    <div className="checkout-panel__heading-group">
                      <h2 className="checkout-panel__title">
                        CUSTOMER INFORMATION
                      </h2>
                      <p className="checkout-panel__subtitle">
                        Required for order updates and delivery contact.
                      </p>
                    </div>
                  </div>
                  {renderFieldGroup(CUSTOMER_FIELDS)}
                </fieldset>

                <fieldset className="checkout-panel">
                  <legend className="sr-only">Shipping Address</legend>
                  <div className="checkout-panel__header">
                    <span className="checkout-panel__step" aria-hidden="true">
                      02
                    </span>
                    <div className="checkout-panel__heading-group">
                      <h2 className="checkout-panel__title">
                        SHIPPING ADDRESS
                      </h2>
                      <p className="checkout-panel__subtitle">
                        Enter the international destination where your pieces will
                        arrive.
                      </p>
                    </div>
                  </div>
                  {renderFieldGroup(SHIPPING_FIELDS)}
                </fieldset>

                <div className="checkout-submit-block">
                  <div className="checkout-submit-row">
                    <button type="submit" className="checkout-submit-btn">
                      <span>CONTINUE TO REVIEW</span>
                      <ArrowRightIcon className="checkout-submit-btn__icon" />
                    </button>

                    {isDirectBuy && directItem ? (
                      <a
                        href={getProductPath(directItem.id)}
                        className="checkout-back-link"
                        onClick={handleReturnToDirectProduct}
                      >
                        BACK TO PRODUCT
                      </a>
                    ) : (
                      <a
                        href="/cart"
                        className="checkout-back-link"
                        onClick={(event) => handleNavClick(event, 'cart')}
                      >
                        RETURN TO BAG
                      </a>
                    )}
                  </div>

                  <p className="checkout-submit-note">
                    Frontend preview — required details are validated locally
                    before payment integration.
                  </p>

                  {isValidated && (
                    <div
                      className="checkout-success"
                      role="status"
                      aria-live="polite"
                    >
                      <span
                        className="checkout-success__dot"
                        aria-hidden="true"
                      />
                      <div className="checkout-success__body">
                        <p className="checkout-success__title">
                          DETAILS VERIFIED FOR {formValues.fullName.toUpperCase()}
                        </p>
                        <p className="checkout-success__copy">
                          Shipping to {formValues.address}, {formValues.city},{' '}
                          {formValues.state} {formValues.postalCode},{' '}
                          {formValues.country}. Payment and order submission are
                          not active in this preview.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </form>

              <aside
                className="checkout-summary"
                aria-labelledby="checkout-summary-heading"
              >
                <div className="checkout-summary__card">
                  <div
                    className="checkout-summary__top-rule"
                    aria-hidden="true"
                  />

                  <div className="checkout-summary__head">
                    <h2
                      id="checkout-summary-heading"
                      className="checkout-summary__title"
                    >
                      ORDER SUMMARY
                    </h2>
                    {isDirectBuy && directItem ? (
                      <a
                        href={getProductPath(directItem.id)}
                        className="checkout-summary__edit"
                        onClick={handleReturnToDirectProduct}
                      >
                        Edit Item
                      </a>
                    ) : (
                      <a
                        href="/cart"
                        className="checkout-summary__edit"
                        onClick={(event) => handleNavClick(event, 'cart')}
                      >
                        Edit Bag
                      </a>
                    )}
                  </div>

                  <ul
                    className="checkout-summary__items"
                    aria-label="Order items"
                  >
                    {activeItems.map((item) => {
                      const catalogProduct = getProductById(item.id)
                      const productHref = getProductPath(item.id)
                      const lineTotal = item.price * item.quantity

                      return (
                        <li
                          key={`${item.id}-${item.size}`}
                          className="checkout-item"
                        >
                          <a
                            href={productHref}
                            className="checkout-item__media"
                            aria-label={`View ${item.name}`}
                            onClick={(event) =>
                              handleProductClick(
                                event,
                                catalogProduct,
                                item.id,
                              )
                            }
                          >
                            {catalogProduct?.primaryImage && (
                              <img
                                src={catalogProduct.primaryImage}
                                alt={catalogProduct.imageAlt || item.name}
                                width="864"
                                height="1152"
                                className="checkout-item__img"
                                decoding="async"
                              />
                            )}
                          </a>

                          <div className="checkout-item__info">
                            <div className="checkout-item__top">
                              <h3 className="checkout-item__name">
                                <a
                                  href={productHref}
                                  className="checkout-item__name-link"
                                  onClick={(event) =>
                                    handleProductClick(
                                      event,
                                      catalogProduct,
                                      item.id,
                                    )
                                  }
                                >
                                  {item.name}
                                </a>
                              </h3>
                              <span className="checkout-item__line-total">
                                ${lineTotal}
                              </span>
                            </div>

                            <dl className="checkout-item__meta">
                              <div className="checkout-item__meta-pair">
                                <dt className="checkout-item__meta-label">
                                  Size
                                </dt>
                                <dd className="checkout-item__meta-value">
                                  {item.size}
                                </dd>
                              </div>

                              <div className="checkout-item__meta-pair">
                                <dt className="checkout-item__meta-label">
                                  Qty
                                </dt>
                                <dd className="checkout-item__meta-value">
                                  {item.quantity}
                                </dd>
                              </div>

                              <div className="checkout-item__meta-pair">
                                <dt className="checkout-item__meta-label">
                                  Price
                                </dt>
                                <dd className="checkout-item__meta-value">
                                  ${item.price}
                                </dd>
                              </div>
                            </dl>
                          </div>
                        </li>
                      )
                    })}
                  </ul>

                  <dl className="checkout-summary__totals">
                    <div className="checkout-summary__row">
                      <dt className="checkout-summary__label">Items</dt>
                      <dd className="checkout-summary__value">{totalCount}</dd>
                    </div>

                    <div className="checkout-summary__row">
                      <dt className="checkout-summary__label">Subtotal</dt>
                      <dd className="checkout-summary__value">
                        ${cartSubtotal} USD
                      </dd>
                    </div>

                    <div className="checkout-summary__row">
                      <dt className="checkout-summary__label">Shipping</dt>
                      <dd className="checkout-summary__value checkout-summary__value--muted">
                        Complimentary
                      </dd>
                    </div>

                    <div className="checkout-summary__row checkout-summary__row--total">
                      <dt className="checkout-summary__total-label">
                        Order Total
                      </dt>
                      <dd className="checkout-summary__total-value">
                        ${orderTotal} USD
                      </dd>
                    </div>
                  </dl>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default CheckoutPage
