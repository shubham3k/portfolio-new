import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shubham Kushwaha — AI Automation Engineer',
  description: 'AI Automation Engineer building LLM-integrated applications, multimodal RAG systems, voice agents, and production automation workflows.',
  openGraph: {
    title: 'Shubham Kushwaha — AI Automation Engineer',
    description: 'AI systems, built for the real world.',
    type: 'website',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
