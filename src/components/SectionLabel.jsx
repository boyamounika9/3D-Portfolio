export default function SectionLabel({ index, title }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="font-mono text-xs text-cyan/80">{String(index).padStart(2, '0')}</span>
      <span className="h-px w-8 bg-mist/20" />
      <span className="eyebrow">{title}</span>
    </div>
  )
}
