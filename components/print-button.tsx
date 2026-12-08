export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="font-light transition-opacity duration-200 hover:opacity-70"
      style={{
        fontSize: '13px',
        color: 'var(--background)',
        backgroundColor: 'var(--accent)',
        borderRadius: '6px',
        padding: '8px 16px',
        minHeight: '40px',
      }}
    >
      Print / Save PDF
    </button>
  )
}
