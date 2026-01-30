'use client'

import { AuthProvider } from '@/src/lib/authContext'

export default function Providers({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>
}

