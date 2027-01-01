import { splitHeading } from './split-heading'

/** Heading text with its second half in orange. */
export function TwoTone({ children }: { children: string }) {
  const [first, second] = splitHeading(children)
  return second ? (
    <>
      {first} <em className="kf-hot">{second}</em>
    </>
  ) : (
    first
  )
}
