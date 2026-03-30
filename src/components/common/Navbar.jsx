import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, PhoneCall, Moon, Sun } from 'lucide-react'
import clsx from 'clsx'
import { Button } from './Button.jsx'
import { useScrollPosition } from '../../hooks/useScrollPosition.js'
import { useTheme } from '../../context/ThemeContext.jsx'
import { navLinks } from '../../utils/constants.js'

const navClasses = ({ isActive }) =>
  clsx(
    'relative text-sm font-semibold transition-all duration-300 py-2',
    isActive
      ? 'text-brand'
      : 'text-slate-700 dark:text-gray-300 hover:text-brand dark:hover:text-white',
    'after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brand after:transition-all after:duration-300',
    isActive && 'after:w-full',
    'hover:after:w-full'
  )

const LOGO_LIGHT = '/img/logo.png'   // logo for light/white theme
const LOGO_DARK = '/img/logo2.png'   // logo for dark/black theme

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const scrollY = useScrollPosition()
  const { theme, toggleTheme } = useTheme()
  const solidNav = scrollY > 20
  const logoSrc = theme === 'dark' ? LOGO_DARK : LOGO_LIGHT

  return (
    <>
      {/* Main Navbar */}
      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          solidNav
            ? 'bg-white/98 dark:bg-slate-950/98 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-2xl shadow-black/10 dark:shadow-black/20'
            : 'bg-transparent backdrop-blur-sm'
        )}
      >
        <div className="container-gutter">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-brand/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <img
                  src={logoSrc}
                  alt="ColMac Tech logo"
                  className="h-10 w-auto relative z-10 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span className="font-display text-xl font-bold text-slate-900 dark:text-white hidden sm:inline-block">
                ColMac<span className="text-brand">Tech</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
              {navLinks.map((item) => (
                <NavLink key={item.to} to={item.to} className={navClasses}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA Buttons */}
            <div className="hidden items-center gap-4 lg:flex">
              {/* Theme Toggle - Desktop */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="group rounded-full border border-slate-200 bg-slate-50/80 dark:border-white/10 dark:bg-white/5 p-2.5 text-slate-700 dark:text-gray-300 transition-all duration-300 hover:border-brand hover:bg-brand/10 hover:text-brand dark:hover:border-brand dark:hover:bg-brand/10 dark:hover:text-brand"
              >
                {theme === 'dark' ? (
                  <Sun size={18} className="transition-transform group-hover:rotate-180 duration-500" />
                ) : (
                  <Moon size={18} className="transition-transform group-hover:-rotate-12 duration-300" />
                )}
              </button>

              <Button as={Link} to="/contact" className="gap-2 group">
                <PhoneCall size={16} className="transition-transform group-hover:rotate-12" />
                Get Quote
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className={clsx(
                'inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 lg:hidden',
                isOpen
                  ? 'border-brand bg-brand/10 text-brand rotate-90'
                  : 'border-slate-200 bg-slate-50/80 dark:border-white/10 dark:bg-white/5 text-slate-900 dark:text-white hover:border-brand hover:text-brand'
              )}
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Menu – Slides in from the right */}
      <div
        className={clsx(
          'fixed inset-0 z-50 lg:hidden transition-opacity duration-300',
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />

        {/* Sidebar Panel */}
        <div
          className={clsx(
            'absolute inset-y-0 right-0 w-80 max-w-[90vw] bg-white/99 dark:bg-slate-950/99 backdrop-blur-2xl border-l border-slate-200 dark:border-white/10 shadow-2xl flex flex-col',
            'transition-transform duration-300 ease-out',
            isOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-white/10">
            <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
              <img src={logoSrc} alt="ColMac Tech" className="h-9 w-auto" />
              <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
                ColMac<span className="text-brand">Tech</span>
              </span>
            </Link>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-2 text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition"
              aria-label="Close menu"
            >
              <X size={26} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-1 overflow-y-auto px-6 py-8">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  clsx(
                    'block rounded-lg px-5 py-4 text-lg font-semibold transition-all duration-200',
                    isActive
                      ? 'bg-brand/10 text-brand border-l-4 border-brand'
                        : 'text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  )
                }
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Footer Actions */}
          <div className="border-t border-slate-200 dark:border-white/10 p-6 space-y-5">
            <Button
              as={Link}
              to="/contact"
              className="w-full justify-center gap-2 py-4 text-lg"
              onClick={() => setIsOpen(false)}
            >
              <PhoneCall size={18} />
              Get Quote
            </Button>

            {/* Theme Toggle - Mobile (exactly like desktop) */}
            <button
              onClick={() => {
                toggleTheme()
                setIsOpen(false)
              }}
              aria-label="Toggle theme"
              className="group flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-slate-50/80 dark:border-white/10 dark:bg-white/5 px-6 py-4 text-slate-700 dark:text-gray-300 transition-all duration-300 hover:border-brand hover:bg-brand/10 hover:text-brand dark:hover:border-brand dark:hover:bg-brand/10 dark:hover:text-brand"
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={20} className="transition-transform group-hover:rotate-180 duration-500" />
                  <span className="font-medium">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon size={20} className="transition-transform group-hover:-rotate-12 duration-300" />
                  <span className="font-medium">Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}