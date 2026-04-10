interface Props { text: string }

export function AISuggestion({ text }: Props) {
  return (
    <div className="bg-brand-50 border border-brand-100 rounded-xl px-4 py-3 flex gap-3">
      <span className="text-brand-500 text-base flex-shrink-0 mt-0.5">✦</span>
      <div>
        <p className="text-xs font-medium text-brand-700 mb-0.5">Sugestão da IA</p>
        <p className="text-sm text-brand-700 leading-relaxed">{text}</p>
      </div>
    </div>
  )
}
