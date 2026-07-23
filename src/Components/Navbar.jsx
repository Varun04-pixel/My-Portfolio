import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Home', href: '#', current: true },
  { name: 'About', href: '#about', current: false },
  { name: 'Projects', href: '#projects', current: false },
  { name: 'Contact', href: '#contact', current: false },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Navbar() {
  return (
    /* 
      1. absolute top-0 left-0 w-full z-50: Floats over particles without altering canvas height
      2. pointer-events-none: Allows mouse movements over empty nav space to pass through to canvas
    */
    <Disclosure
      as="nav"
      className="absolute top-0 left-0 w-full z-50 pointer-events-none transition-all duration-300"
    >
      {/* Glossy Bar Container (re-enables pointer events for buttons/links) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-2">
        <div className="relative flex h-16 items-center justify-between rounded-2xl bg-emerald-950/50 backdrop-blur-[3px] border border-white/10 px-4 shadow-lg pointer-events-auto">
          
          {/* Mobile Menu Button */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:hidden">
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-slate-300 hover:bg-white/10 hover:text-white focus:outline-none">
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-[open]:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-[open]:block" />
            </DisclosureButton>
          </div>
          
          {/* Brand Logo & Links */}
          <div className="flex flex-1 items-center justify-between">
            <div className="flex shrink-0 items-center font-bold text-xl tracking-wider text-emerald-400">
              Hallo
            </div>
            <div className="hidden sm:ml-8 sm:block">
              <div className="flex space-x-2">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={classNames(
                      item.current 
                        ? 'bg-emerald-500/20 text-white border border-emerald-500/30' 
                        : 'text-slate-300 hover:bg-white/10 hover:text-white',
                      'rounded-lg px-3 py-1.5 text-sm font-medium transition'
                    )}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <DisclosurePanel className="sm:hidden bg-emerald-950/50 backdrop-blur-xl border-b border-white/10 pointer-events-auto">
        <div className="space-y-1 px-2 pt-2 pb-3">
          {navigation.map((item) => (
            <DisclosureButton
              key={item.name}
              as="a"
              href={item.href}
              className={classNames(
                item.current ? 'bg-emerald-400/30 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white',
                'block rounded-md px-3 py-2 text-base font-medium'
              )}
            >
              {item.name}
            </DisclosureButton>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}