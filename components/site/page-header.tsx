export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <section className="border-b border-border bg-secondary/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="text-sm font-semibold tracking-wide text-accent uppercase">{eyebrow}</p>
          )}
          <h1 className="mt-2 text-3xl font-bold text-primary md:text-4xl">{title}</h1>
          {description && <p className="mt-3 text-pretty text-muted-foreground">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
