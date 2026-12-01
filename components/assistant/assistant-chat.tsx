'use client'

import { useEffect, useRef, useState } from 'react'
import { Bot, RotateCcw, Send, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useApp } from '@/components/providers/app-provider'
import { MatchList } from '@/components/onboarding/match-list'
import { extractRequirements, nextQuestion } from '@/lib/ai/assistant'
import { formatPrice } from '@/lib/currency'
import { propertyTypeLabel } from '@/lib/constants'
import { matchProperties, type PropertyMatch } from '@/lib/services/properties'
import type { CustomerRequirements } from '@/lib/types'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  from: 'ai' | 'user'
  text: string
  matches?: PropertyMatch[]
}

const GREETING: Message = {
  id: 'greeting',
  from: 'ai',
  text: "Hi, I'm your PropertyTraders assistant. Tell me what you're looking for — for example “a 3-bedroom villa to buy in Dubai under $5M”.",
}

const SUGGESTIONS = [
  'Villa to buy in Dubai under $5M',
  'Apartment to rent in London',
  'Commercial office to lease in Singapore',
  'Land in Italy for investment, paying cash',
]

function summary(req: CustomerRequirements) {
  return [
    req.propertyType && { label: 'Type', value: propertyTypeLabel(req.propertyType) },
    req.mode && { label: 'Intent', value: req.mode[0].toUpperCase() + req.mode.slice(1) },
    (req.city || req.country) && { label: 'Location', value: [req.city, req.country].filter(Boolean).join(', ') },
    req.budgetUsd && { label: 'Budget', value: `Up to ${formatPrice(req.budgetUsd, 'USD', { compact: true })}` },
    req.timeline && { label: 'Timeline', value: req.timeline },
    req.paymentMethod && { label: 'Payment', value: req.paymentMethod[0].toUpperCase() + req.paymentMethod.slice(1) },
    req.purpose && { label: 'Purpose', value: req.purpose },
  ].filter(Boolean) as { label: string; value: string }[]
}

export function AssistantChat({ countries }: { countries: string[] }) {
  const { requirements, setRequirements } = useApp()
  const [messages, setMessages] = useState<Message[]>([GREETING])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, thinking])

  async function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed || thinking) return
    setInput('')
    setMessages((m) => [...m, { id: crypto.randomUUID(), from: 'user', text: trimmed }])
    setThinking(true)
    await new Promise((r) => setTimeout(r, 700))

    const extracted = extractRequirements(trimmed, countries)
    const merged = { ...requirements, ...extracted }
    setRequirements(merged)
    const matches = matchProperties(merged, 3)
    const question = nextQuestion(merged)

    const reply: Message = {
      id: crypto.randomUUID(),
      from: 'ai',
      text:
        matches.length > 0
          ? `I found ${matches.length} ${matches.length === 1 ? 'property' : 'properties'} that fit so far.${question ? ` To sharpen the results: ${question}` : ' Your profile is complete — I’ll alert you when new matches are listed.'}`
          : question ?? 'I couldn’t find a match yet. Could you widen the budget or try another location?',
      matches: matches.length > 0 ? matches : undefined,
    }
    setMessages((m) => [...m, reply])
    setThinking(false)
  }

  function reset() {
    setRequirements({})
    setMessages([GREETING])
  }

  const facts = summary(requirements)

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
      <section aria-label="Chat" className="flex h-[calc(100dvh-10rem)] min-h-[520px] flex-col overflow-hidden rounded-3xl border border-border bg-card">
        <header className="flex items-center gap-3 border-b border-border px-5 py-4">
          <span className="grid size-10 place-items-center rounded-full bg-accent text-accent-foreground">
            <Bot className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-semibold text-primary">PropertyTraders AI</h1>
            <p className="text-xs text-muted-foreground">Requirement collection & property matching</p>
          </div>
          <Button variant="ghost" size="sm" className="ml-auto gap-1.5" onClick={reset}>
            <RotateCcw className="size-3.5" aria-hidden="true" /> New chat
          </Button>
        </header>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5" aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={cn('flex flex-col gap-3', m.from === 'user' ? 'items-end' : 'items-start')}>
              <p
                className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  m.from === 'ai' ? 'rounded-tl-sm bg-secondary' : 'rounded-tr-sm bg-primary text-primary-foreground',
                )}
              >
                {m.text}
              </p>
              {m.matches && (
                <div className="w-full max-w-xl">
                  <MatchList matches={m.matches} />
                </div>
              )}
            </div>
          ))}
          {thinking && (
            <p className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-sm bg-secondary px-4 py-3" aria-label="Assistant is typing">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 120}ms` }} />
              ))}
            </p>
          )}
          <div ref={endRef} />
        </div>

        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 px-5 pb-3">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-primary hover:border-accent hover:bg-accent/5"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault()
            send(input)
          }}
          className="flex items-end gap-2 border-t border-border p-4"
        >
          <label className="flex-1">
            <span className="sr-only">Message the assistant</span>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                  e.preventDefault()
                  send(input)
                }
              }}
              rows={1}
              placeholder="Describe the property you need…"
              className="max-h-32 min-h-11 w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
            />
          </label>
          <Button type="submit" size="icon-lg" className="size-11 bg-accent text-accent-foreground hover:bg-accent/90" disabled={!input.trim() || thinking} aria-label="Send message">
            <Send className="size-4" />
          </Button>
        </form>
      </section>

      <aside className="flex flex-col gap-4 self-start rounded-3xl border border-border p-5 lg:sticky lg:top-24">
        <h2 className="flex items-center gap-2 font-semibold text-primary">
          <Sparkles className="size-4 text-accent" aria-hidden="true" /> Your requirements
        </h2>
        {facts.length === 0 ? (
          <p className="text-sm text-muted-foreground">As you chat, I&apos;ll capture your needs here.</p>
        ) : (
          <dl className="flex flex-col gap-3">
            {facts.map((f) => (
              <div key={f.label} className="flex items-center justify-between gap-3 border-b border-border pb-2 text-sm last:border-0">
                <dt className="text-muted-foreground">{f.label}</dt>
                <dd className="text-right font-medium text-primary">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="rounded-xl bg-secondary p-3 text-xs text-muted-foreground">
          Prototype assistant: uses local rule-based extraction. Ready to connect to an AI model via the AI SDK.
        </p>
      </aside>
    </div>
  )
}
