const recipient = 'info@millennialtechnologysolutions.com'
const allowedInquiries = new Set([
  'Discuss a project',
  'Hire talent',
  'Join the talent network',
  'Other inquiry',
])

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
})

export default async (request) => {
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405)

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!apiKey || !from) {
    console.error('Contact form is missing RESEND_API_KEY or RESEND_FROM_EMAIL.')
    return json({ error: 'The contact form is not configured yet. Please email us directly.' }, 503)
  }

  let data
  try {
    data = await request.json()
  } catch {
    return json({ error: 'Please check the form and try again.' }, 400)
  }

  // Quietly accept bot submissions without forwarding them.
  if (typeof data['bot-field'] === 'string' && data['bot-field'].trim()) {
    return json({ success: true })
  }

  const name = typeof data.name === 'string' ? data.name.trim().slice(0, 120) : ''
  const email = typeof data.email === 'string' ? data.email.trim().slice(0, 254) : ''
  const inquiry = typeof data.inquiry === 'string' && allowedInquiries.has(data.inquiry) ? data.inquiry : ''
  const message = typeof data.message === 'string' ? data.message.trim().slice(0, 5000) : ''

  if (!name || !inquiry || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'Please complete the required fields with a valid email address.' }, 400)
  }
  if (inquiry === 'Join the talent network' && data.candidate_consent !== 'Yes') {
    return json({ error: 'Please confirm the candidate contact permission to continue.' }, 400)
  }

  const details = [
    `Inquiry: ${inquiry}`,
    `Name: ${name}`,
    `Email: ${email}`,
    data.project_area ? `Project area: ${String(data.project_area).slice(0, 120)}` : '',
    data.project_timing ? `Project timing: ${String(data.project_timing).slice(0, 120)}` : '',
    data.specialization ? `Technology focus: ${String(data.specialization).slice(0, 120)}` : '',
    data.experience ? `Experience: ${String(data.experience).slice(0, 80)}` : '',
    data.profile_url ? `Profile: ${String(data.profile_url).slice(0, 500)}` : '',
    data.candidate_consent === 'Yes' ? 'Candidate contact permission: Yes' : '',
    '',
    'Message:',
    message,
  ].filter(Boolean).join('\n')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: `Website inquiry: ${inquiry}`,
        text: details,
      }),
    })

    if (!response.ok) {
      const detail = await response.text()
      console.error('Resend rejected contact email:', response.status, detail.slice(0, 500))
      return json({ error: 'We could not send your message just now. Please email us directly.' }, 502)
    }

    return json({ success: true })
  } catch (error) {
    console.error('Resend contact request failed:', error)
    return json({ error: 'We could not send your message just now. Please email us directly.' }, 502)
  }
}
