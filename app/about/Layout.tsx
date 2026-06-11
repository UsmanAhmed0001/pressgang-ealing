import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About — Press Gang Ealing',
  description: "Twenty years of Ealing's most trusted garment care.",
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}