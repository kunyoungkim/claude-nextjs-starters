import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { siteConfig } from "@/lib/config"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: `About | ${siteConfig.name}`,
  description: `Learn more about ${siteConfig.name} and the technologies behind it.`,
}

export default function AboutPage() {
  return (
    <section className="container max-w-3xl py-24">
      <Button variant="ghost" size="sm" asChild className="mb-8">
        <Link href="/">
          <ArrowLeft className="size-4" />
          Back to Home
        </Link>
      </Button>
      <h1 className="font-heading text-4xl font-bold tracking-tight">
        About
      </h1>
      <div className="mt-8 space-y-6 text-muted-foreground">
        <p>
          {siteConfig.name} is a modern web starter kit designed to help
          developers ship faster. It comes pre-configured with the tools and
          patterns you need for production-ready web applications.
        </p>
        <h2 className="text-xl font-semibold text-foreground">Tech Stack</h2>
        <ul className="list-inside list-disc space-y-2">
          <li>
            <strong className="text-foreground">Next.js 16</strong> — App
            Router with React Server Components
          </li>
          <li>
            <strong className="text-foreground">React 19</strong> — Latest
            React with concurrent features
          </li>
          <li>
            <strong className="text-foreground">TypeScript</strong> — Strict
            mode for type safety
          </li>
          <li>
            <strong className="text-foreground">Tailwind CSS v4</strong> —
            Utility-first styling with OKLch colors
          </li>
          <li>
            <strong className="text-foreground">shadcn/ui</strong> — 20+
            accessible components built on Radix UI
          </li>
          <li>
            <strong className="text-foreground">Lucide Icons</strong> —
            Beautiful, consistent icon set
          </li>
        </ul>
        <h2 className="text-xl font-semibold text-foreground">
          Getting Started
        </h2>
        <p>
          Clone the repository, install dependencies, and start building. The
          starter includes a responsive header with mobile navigation, dark mode
          toggle, footer, and a landing page template you can customize.
        </p>
      </div>
    </section>
  )
}
