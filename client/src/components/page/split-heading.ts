/** Small words that read badly at the end of the first half. */
const HOLD = new Set(
  'a an the for and or to of in on with without by from at your our their its we you that who what when where why how is are do does can cannot should could not no one two three every each any has have see keep give it if but into about after before be because'.split(' '),
)
/** Words that start a new thought, so they open the second half well. */
const OPEN = new Set(
  'for and or to of in on with without by from that who when where before after your built into inside is does do against as until whatever because'.split(' '),
)

/** First halves set by hand, where the best break is not near the middle. */
const FIRST = [
  'Get a demo',
  'One system',
  'Questions',
  'A day',
  'Who',
  'Works',
  'Ways',
  'Sell',
  'Software',
  'How to read',
  'Give one answer',
  'The kind of work',
]
const STARTS = /^(Get a demo built|One system for|Questions about|A day at|Who to ask|Ways to look|Works well|Sell and|Software for container|How to read a|Give one answer to|The kind of work) /

/** Breaks a heading in two near its middle, at the most natural place. */
export function splitHeading(text: string): [string, string] {
  if (STARTS.test(text)) {
    const first = FIRST.find((half) => text.startsWith(`${half} `))
    if (first) return [first, text.slice(first.length + 1)]
  }
  const words = text.split(' ')
  if (words.length < 2) return [text, '']
  let best = 1
  let low = Infinity
  for (let i = 1; i < words.length; i++) {
    const left = words.slice(0, i).join(' ').length
    const last = words[i - 1]
    let cost = Math.abs(2 * left - text.length) / text.length
    if (/[.,?]$/.test(last)) cost -= 0.5
    else if (HOLD.has(last.toLowerCase())) cost += 0.5
    if (OPEN.has(words[i].toLowerCase())) cost -= 0.2
    if (cost < low) [best, low] = [i, cost]
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}
