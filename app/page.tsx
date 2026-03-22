import Link from "next/link"
import {
  Zap,
  Code,
  Moon,
  Smartphone,
  Layers,
  Shield,
  ArrowRight,
  Github,
} from "lucide-react"

import { siteConfig } from "@/lib/config"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: Zap,
    title: "Fast by Default",
    description:
      "Built on Next.js with React Server Components for optimal performance and minimal client-side JavaScript.",
  },
  {
    icon: Code,
    title: "TypeScript",
    description:
      "Full TypeScript support with strict mode enabled. Catch errors at build time, not runtime.",
  },
  {
    icon: Moon,
    title: "Dark Mode",
    description:
      "Beautiful dark mode powered by next-themes with system preference detection and smooth transitions.",
  },
  {
    icon: Smartphone,
    title: "Responsive",
    description:
      "Mobile-first responsive design with Tailwind CSS. Looks great on any screen size.",
  },
  {
    icon: Layers,
    title: "Components",
    description:
      "20+ pre-installed shadcn/ui components built on Radix UI. Accessible, customizable, and open source.",
  },
  {
    icon: Shield,
    title: "Accessible",
    description:
      "WCAG compliant components with proper ARIA attributes, keyboard navigation, and screen reader support.",
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="container flex flex-col items-center gap-8 py-24 text-center md:py-32">
        <Badge variant="secondary" className="px-3 py-1">
          Open Source Starter Kit
        </Badge>
        <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight md:text-6xl">
          Build your next project{" "}
          <br className="hidden sm:block" />
          with confidence
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
          A production-ready Next.js starter with TypeScript, Tailwind CSS,
          shadcn/ui, dark mode, and more. Clone and start building.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/#features">
              Get Started
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="size-4" />
              GitHub
            </a>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container space-y-12 py-24">
        <div className="space-y-4 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Everything you need
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            A carefully curated set of tools and patterns so you can focus on
            building your product, not configuring your stack.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="transition-shadow hover:shadow-md"
            >
              <CardHeader>
                <feature.icon className="mb-2 size-5 text-muted-foreground" />
                <CardTitle className="text-base">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-24">
        <div className="space-y-6 rounded-xl border bg-muted/50 p-8 text-center md:p-16">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Ready to get started?
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Clone the template and start building your next project in minutes.
            No complex configuration required.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                Clone Template
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
