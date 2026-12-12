interface Props<T extends string> {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
  className?: string
}

export default function Segmented<T extends string>({ label, value, options, onChange, className = '' }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={`inline-flex rounded-md border border-line p-1 ${className}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`rounded px-4 py-2 text-sm transition-colors ${value === o.value ? 'bg-paper font-semibold text-ink' : 'text-mute hover:text-paper'}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
