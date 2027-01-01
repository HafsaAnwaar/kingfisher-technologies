export type DemoRequest = {
  email: string
  company: string
  name: string
  role?: string
  modes: string[]
  note?: string
}

export type DemoResponse = {
  id: string
  mailed?: boolean
  channel?: string
  to?: string
  activationRequired?: boolean
  warning?: string
}

export async function submitDemoRequest(body: DemoRequest): Promise<DemoResponse> {
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new Error('Your request was not sent. Please try again.')
  }
  const data = (await response.json()) as DemoResponse
  if (data.mailed === false) {
    throw new Error('We saved your request, but could not email our team. Please also write to inquiry@kingfishertec.com.')
  }
  return data
}
