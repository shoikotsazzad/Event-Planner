interface SectionEyebrowProps {
  text: string
  className?: string
}

export default function SectionEyebrow({ text, className = '' }: SectionEyebrowProps) {
  return (
    <p
      className={`text-[11px] font-dm tracking-[0.25em] uppercase text-rose mb-4 ${className}`}
    >
      {text}
    </p>
  )
}
