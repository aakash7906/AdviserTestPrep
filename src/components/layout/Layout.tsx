import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { DesktopDeviceFrame } from './DesktopDeviceFrame'
import { SplashOnboarding } from '@/components/shared/SplashOnboarding'

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return (
    <DesktopDeviceFrame>
      <SplashOnboarding />
      <div className="flex min-h-svh flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1 pb-24 lg:pb-0">
          <Outlet />
        </main>
      </div>
    </DesktopDeviceFrame>
  )
}
