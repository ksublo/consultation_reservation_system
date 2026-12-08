import { useEffect, useRef, useState } from 'react'
import logo from '../assets/consultation-reservations-wordmark.png'
import type { Language, TFunction } from '../i18n'
import type { Notification, UserRole } from '../types/api'

type TeacherView = 'slots' | 'requests'
type StudentView = 'booking' | 'reservations'

interface NavigationProps {
  activeRole?: UserRole
  title?: string
  onDocumentation?: () => void
  isDocumentation?: boolean
  userLogin?: string
  onLogout?: () => void
  onRefresh?: () => void
  teacherView?: TeacherView
  onTeacherViewChange?: (view: TeacherView) => void
  studentView?: StudentView
  onStudentViewChange?: (view: StudentView) => void
  language: Language
  onLanguageChange: (language: Language) => void
  t: TFunction
  notifications?: Notification[]
  onNotificationRead?: (notificationId: string) => void
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v6h-6" />
    </svg>
  )
}

function LogoutIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 17l5-5-5-5M15 12H3M14 4h5v16h-5" />
    </svg>
  )
}
function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </svg>
  )
}
function notificationSlot(notification: Notification, language: Language) {
  if (!notification.startsAt || !notification.endsAt) return null
  const locale = language === 'cs' ? 'cs-CZ' : 'en-GB'
  const date = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'Europe/Prague',
  }).format(new Date(notification.startsAt))
  const time = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Prague',
  })
  return `${date} · ${time.format(new Date(notification.startsAt))}–${time.format(new Date(notification.endsAt))}`
}

function notificationStatusClass(type: string) {
  const normalizedType = type.toUpperCase()
  if (normalizedType.includes('CANCEL')) return 'cancelled'
  if (normalizedType.includes('APPROV') || normalizedType.includes('CONFIRM')) return 'confirmed'
  if (normalizedType.includes('CREAT') || normalizedType.includes('PENDING')) return 'pending'
  return 'neutral'
}

function notificationTitle(notification: Notification, t: TFunction) {
  switch (notification.type) {
    case 'RESERVATION_CREATED':
      return t('notificationNewRequest')
    case 'RESERVATION_APPROVED':
      return t('notificationApproved')
    case 'RESERVATION_CANCELLED':
      return notification.cancelledByName
        ? t('notificationCancelled')
        : t('notificationAutoCancelled')
    default:
      return notification.title
  }
}

function notificationMessage(notification: Notification, t: TFunction) {
  let message: string
  switch (notification.type) {
    case 'RESERVATION_CREATED':
      message = t('notificationRequestCreated').replace(
        '{name}',
        notification.studentName ?? t('student'),
      )
      break
    case 'RESERVATION_APPROVED':
      message = t('notificationRequestApproved').replace(
        '{name}',
        notification.teacherName ?? t('teacher'),
      )
      break
    case 'RESERVATION_CANCELLED':
      if (!notification.cancelledByName) return t('notificationRequestAutoCancelled')
      message = t('notificationRequestCancelled').replace('{name}', notification.cancelledByName)
      if (notification.cancellationNote?.trim())
        message += ` ${t('notificationReason')}: ${notification.cancellationNote.trim()}`
      break
    default:
      return notification.message
  }
  return message
}

function MenuIcon() {
  return (
    <span className="hamburger-icon" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 12H5m6-6-6 6 6 6" />
    </svg>
  )
}

export default function Navigation({
  activeRole,
  onDocumentation,
  isDocumentation,
  userLogin,
  onLogout,
  onRefresh,
  teacherView,
  onTeacherViewChange,
  studentView,
  onStudentViewChange,
  language,
  onLanguageChange,
  t,
  notifications = [],
  onNotificationRead,
}: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const hasSession = Boolean(activeRole && userLogin)
  const roleLabel = activeRole === 'STUDENT' ? t('student') : t('teacher')
  const unreadCount = notifications.filter((notification) => !notification.readAt).length
  function openNotifications() {
    setNotificationsOpen(true)
  }

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])
  useEffect(() => {
    if (!hasSession) setNotificationsOpen(false)
  }, [hasSession])

  function closeMenu() {
    setMenuOpen(false)
  }

  function selectStudentView(view: StudentView) {
    onStudentViewChange?.(view)
    closeMenu()
  }

  function selectTeacherView(view: TeacherView) {
    onTeacherViewChange?.(view)
    closeMenu()
  }

  function changeLanguage(nextLanguage: Language) {
    onLanguageChange(nextLanguage)
    closeMenu()
  }

  function renderNavigation(className: string) {
    if (activeRole === 'STUDENT') {
      return (
        <nav className={className} aria-label={t('appTitle')}>
          <button
            className={studentView === 'booking' ? 'active' : ''}
            type="button"
            onClick={() => selectStudentView('booking')}
          >
            {t('booking')}
          </button>
          <button
            className={studentView === 'reservations' ? 'active' : ''}
            type="button"
            onClick={() => selectStudentView('reservations')}
          >
            {t('myReservations')}
          </button>
        </nav>
      )
    }

    if (activeRole === 'TEACHER') {
      return (
        <nav className={className} aria-label={t('appTitle')}>
          <button
            className={teacherView === 'slots' ? 'active' : ''}
            type="button"
            onClick={() => selectTeacherView('slots')}
          >
            {t('slots')}
          </button>
          <button
            className={teacherView === 'requests' ? 'active' : ''}
            type="button"
            onClick={() => selectTeacherView('requests')}
          >
            {t('requests')}
          </button>
        </nav>
      )
    }

    return null
  }

  return (
    <header className="site-navigation">
      <div className="navigation-content">
        <div className="brand">
          <img src={logo} alt="Consultation Reservations" />
        </div>

        {renderNavigation('primary-navigation')}
        <div className="navigation-actions">
          {hasSession && (
            <span className="user-role">
              {roleLabel}: <b>{userLogin}</b>
            </span>
          )}
          <div className="desktop-controls">
            {onDocumentation && !isDocumentation && (
              <button className="documentation-link" type="button" onClick={onDocumentation}>
                {t('documentation')}
              </button>
            )}
            <div className="language-switch" aria-label={t('language')}>
              <button
                className={language === 'cs' ? 'active' : ''}
                type="button"
                aria-label="Čeština"
                onClick={() => onLanguageChange('cs')}
              >
                CS
              </button>
              <button
                className={language === 'en' ? 'active' : ''}
                type="button"
                aria-label="English"
                onClick={() => onLanguageChange('en')}
              >
                EN
              </button>
            </div>
            {onRefresh && (
              <button
                className="icon-button refresh-button"
                type="button"
                aria-label={t('refreshSlots')}
                onClick={onRefresh}
              >
                <RefreshIcon />
              </button>
            )}
            {hasSession && (
              <button
                className="icon-button notification-button"
                type="button"
                aria-label={t('notifications')}
                onClick={openNotifications}
              >
                <BellIcon />
                {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
              </button>
            )}
            {onLogout && (
              <button
                className="icon-button logout-button"
                type="button"
                aria-label={hasSession ? t('logout') : t('back')}
                onClick={onLogout}
              >
                <LogoutIcon />
              </button>
            )}
          </div>
          {hasSession && (
            <button
              className="icon-button mobile-notification-button"
              type="button"
              aria-label={t('notifications')}
              onClick={openNotifications}
            >
              <BellIcon />
              {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
            </button>
          )}
          {onDocumentation && isDocumentation && (
            <button
              className="docs-back-button"
              type="button"
              aria-label={t('back')}
              onClick={onDocumentation}
            >
              <BackIcon />
            </button>
          )}
          <button
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            type="button"
            aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={menuOpen}
            aria-controls="account-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon />
          </button>
        </div>

        {menuOpen && (
          <>
            <button
              className="navigation-menu-backdrop"
              type="button"
              aria-label={t('closeMenu')}
              onClick={closeMenu}
            />
            <div id="account-menu" ref={menuRef} className="navigation-menu" role="dialog">
              {hasSession && (
                <div className="menu-account">
                  <span>{roleLabel}</span>
                  <strong>{userLogin}</strong>
                </div>
              )}

              {onDocumentation && !isDocumentation && (
                <nav className="public-menu-navigation" aria-label={t('documentation')}>
                  <button
                    type="button"
                    onClick={() => {
                      onDocumentation()
                      closeMenu()
                    }}
                  >
                    {t('documentation')}
                  </button>
                </nav>
              )}

              {renderNavigation('menu-navigation')}

              <div className="menu-controls">
                <div className="language-switch" aria-label={t('language')}>
                  <button
                    className={language === 'cs' ? 'active' : ''}
                    type="button"
                    aria-label="Čeština"
                    onClick={() => changeLanguage('cs')}
                  >
                    CS
                  </button>
                  <button
                    className={language === 'en' ? 'active' : ''}
                    type="button"
                    aria-label="English"
                    onClick={() => changeLanguage('en')}
                  >
                    EN
                  </button>
                </div>

                {(onRefresh || onLogout) && (
                  <div className="menu-icon-actions">
                    {onRefresh && (
                      <button
                        className="menu-icon-action"
                        type="button"
                        aria-label={t('refreshSlots')}
                        onClick={() => {
                          onRefresh()
                          closeMenu()
                        }}
                      >
                        <RefreshIcon />
                      </button>
                    )}
                    {onLogout && (
                      <button
                        className="menu-icon-action danger"
                        type="button"
                        aria-label={hasSession ? t('logout') : t('back')}
                        onClick={onLogout}
                      >
                        <LogoutIcon />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
        {notificationsOpen && (
          <div
            className="notification-modal-backdrop"
            role="presentation"
            onClick={() => setNotificationsOpen(false)}
          >
            <section
              className="notification-modal"
              role="dialog"
              aria-modal="true"
              aria-label={t('notifications')}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="notification-modal-header">
                <h2>{t('notifications')}</h2>
                <button
                  type="button"
                  aria-label={t('closeNotifications')}
                  onClick={() => setNotificationsOpen(false)}
                >
                  ×
                </button>
              </div>
              {notifications.length === 0 ? (
                <p className="notification-empty">{t('notificationsEmpty')}</p>
              ) : (
                <ul className="notification-list">
                  {notifications.map((notification) => (
                    <li
                      key={notification.id}
                      className={`notification-${notificationStatusClass(notification.type)} ${notification.readAt ? 'read' : 'unread'}`}
                    >
                      <button
                        className="notification-read"
                        type="button"
                        aria-label="Označit jako přečtené"
                        onClick={() => onNotificationRead?.(notification.id)}
                      >
                        ×
                      </button>
                      <strong>{notificationTitle(notification, t)}</strong>
                      <span>{notificationMessage(notification, t)}</span>
                      {notificationSlot(notification, language) && (
                        <small>{notificationSlot(notification, language)}</small>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </div>
    </header>
  )
}
