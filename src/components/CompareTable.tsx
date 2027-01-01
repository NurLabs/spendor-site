import { FEATURES, includes, PLANS } from '@/data/plans'

/** Every feature against the three plans, side by side. */
export function CompareTable() {
  return (
    <div className="raised overflow-x-auto rounded-[28px] bg-card">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">What each plan includes</caption>
        <thead>
          <tr className="border-b-2 border-line">
            <th scope="col" className="px-4 py-4 text-lg font-black sm:px-5">Feature</th>
            {PLANS.map(({ id, name }) => <th key={id} scope="col" className="w-14 px-1 py-4 text-center font-black sm:w-24 sm:px-3 sm:text-lg">{name}</th>)}
          </tr>
        </thead>
        <tbody>
          {FEATURES.map(({ label, from, amounts }) => (
            <tr key={label} className="border-b border-line last:border-0">
              <th scope="row" className="px-4 py-3 font-semibold sm:px-5">{label}</th>
              {PLANS.map(({ id }) => {
                const has = includes(id, from)
                return (
                  <td key={id} className="px-1 py-3 text-center font-black sm:px-3">
                    {amounts ? amounts[id] : has
                      ? <span className="text-accent" aria-label="Included">✓</span>
                      : <span className="text-soft opacity-50" aria-label="Not included">✕</span>}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
