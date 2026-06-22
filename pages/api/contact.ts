import type { NextApiRequest, NextApiResponse } from 'next'
import { contactSchema } from '@lib/validations'
import { sendContactEmail } from '@lib/resend'

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed.' })
  }

  const parsed = contactSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(422).json({ ok: false, error: 'Validation failed.' })
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return res.status(200).json({ ok: true })
  }

  const result = await sendContactEmail(parsed.data)
  if (!result.ok) {
    if (result.reason === 'not_configured') {
      return res.status(503).json({ ok: false, error: "Email service isn't configured yet. Set RESEND_API_KEY." })
    }
    return res.status(502).json({ ok: false, error: "The message couldn't be sent. Please email me directly." })
  }

  return res.status(200).json({ ok: true })
}

export default handler
