import Link from 'next/link'
import { Bot, Sparkles } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const SAMPLE = [
  { from: 'ai', text: 'Hi! What kind of property are you looking for?' },
  { from: 'user', text: 'A 3-bedroom villa to buy in Dubai, under $5M.' },
  { from: 'ai', text: 'Great — I found 4 matches. The Palm Jumeirah villa is a 92% match.' },
]

export function AssistantPromo() {
  return (
    <section aria-labelledby="assistant-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-primary p-8 md:grid-cols-2 md:p-12">
        <div className="flex flex-col gap-5">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
            <Sparkles className="size-3.5" aria-hidden="true" /> AI Property Assistant
          </p>
          <h2 id="assistant-heading" className="text-3xl font-bold text-primary-foreground md:text-4xl">
            Tell us what you need. We&apos;ll find the match.
          </h2>
          <p className="text-pretty text-primary-foreground/75">
            Answer a few questions about property type, location, budget and timeline. Our assistant
            ranks listings across the globe and explains why each one fits.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/assistant"
              className={cn(buttonVariants(), 'h-11 bg-accent px-5 text-accent-foreground hover:bg-accent/90')}
            >
              Chat with the assistant
            </Link>
            <Link
              href="/onboarding"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-11 border-primary-foreground/30 bg-transparent px-5 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground',
              )}
            >
              Take the questionnaire
            </Link>
          </div>
        </div>
        <div aria-hidden="true" className="flex flex-col gap-3 rounded-2xl bg-background p-5 shadow-2xl">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <span className="grid size-8 place-items-center rounded-full bg-accent text-accent-foreground">
              <Bot className="size-4" />
            </span>
            <span className="text-sm font-semibold text-primary">PropertyTraders AI</span>
            <span className="ml-auto size-2 rounded-full bg-accent" />
          </div>
          {SAMPLE.map((m, i) => (
            <p
              key={i}
              className={cn(
                'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm',
                m.from === 'ai'
                  ? 'self-start rounded-tl-sm bg-secondary text-foreground'
                  : 'self-end rounded-tr-sm bg-primary text-primary-foreground',
              )}
            >
              {m.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
