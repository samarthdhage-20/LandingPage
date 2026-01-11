"use client"

const headlines = [
  { source: "Times Now", headline: "Government's Bold Move on Economic Reforms" },
  { source: "NDTV", headline: "Opposition Questions Timing of Policy Changes" },
  { source: "The Hindu", headline: "Experts Divided on Long-term Impact" },
  { source: "Republic TV", headline: "Citizens Celebrate New Initiative" },
  { source: "The Wire", headline: "Ground Report: Mixed Reactions from Affected Communities" },
  { source: "India Today", headline: "Political Analysts Weigh In on Latest Developments" },
]

export function Ticker() {
  const tickerContent = [...headlines, ...headlines]

  return (
    <section id="ticker" className="py-4 bg-secondary/10 border-y border-border overflow-hidden">
      <div className="ticker-content flex gap-8 whitespace-nowrap">
        {tickerContent.map((item, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-primary">{item.source}:</span>
            <span className="text-muted-foreground">{item.headline}</span>
            <span className="text-border">|</span>
          </div>
        ))}
      </div>
    </section>
  )
}
