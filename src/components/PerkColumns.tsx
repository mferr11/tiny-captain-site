import Footnote from './Footnote'
import './PerkColumns.css'

export type Perk = {
  label: string
  detail: string
  kind: 'active' | 'passive'
}

type PerkColumnsProps = {
  perks: Perk[]
  footnote?: string
}

const GROUPS = [
  { kind: 'active', title: 'Active', blurb: '' },
  { kind: 'passive', title: 'Passive', blurb: '' },
] as const

// Perks side by side in two columns, active and passive, so the split the copy
// describes reads at a glance. A branching line leads down from the copy above
// into the two columns. The columns stack, and the branch hides, on narrow screens.
export default function PerkColumns({ perks, footnote }: PerkColumnsProps) {
  return (
    <div className="perk-columns">
      <div className="perk-columns__branch" aria-hidden="true">
        <span className="perk-columns__arm perk-columns__arm--active" />
        <span className="perk-columns__arm perk-columns__arm--passive" />
      </div>

      <div className="perk-columns__grid">
        {GROUPS.map((group) => (
          <section className={`perk-group perk-group--${group.kind}`} key={group.kind}>
            <h3 className="perk-group__title">{group.title}</h3>
            <p className="perk-group__blurb">{group.blurb}</p>
            <ul className="perk-group__list">
              {perks
                .filter((perk) => perk.kind === group.kind)
                .map((perk) => (
                  <li className="perk-card" key={perk.label}>
                    <span className="perk-card__label">{perk.label}</span>
                    <span className="perk-card__detail">{perk.detail}</span>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>

      {footnote && <Footnote>{footnote}</Footnote>}
    </div>
  )
}
