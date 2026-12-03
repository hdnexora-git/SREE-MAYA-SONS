export function SectionHeading({ children, as: Tag = 'h2' }: { children: string; as?: 'h1' | 'h2' }) {
  return (
    <div className="flex items-center justify-center gap-6">
      <span className="hidden h-px w-16 bg-bronze/60 sm:block" />
      <Tag className="text-center text-3xl sm:text-4xl">{children}</Tag>
      <span className="hidden h-px w-16 bg-bronze/60 sm:block" />
    </div>
  )
}
