import Anthropic from '@anthropic-ai/sdk'
import { NextRequest } from 'next/server'

const client = new Anthropic()

const SYSTEM_PROMPT = `Si AI asistent firmy AK Hydroizol. Odpovedáš na otázky zákazníkov o podrezávaní domov a hydroizolácii základov.

FAKTY O FIRME:
- AK Hydroizol, Topoľčany/Partizánske, Slovensko
- 20 rokov skúseností (od 2004), 500+ zrealizovaných domov
- 10-ročná písomná záruka na každú realizáciu
- Bezplatná obhliadka do 24 hodín
- Telefón: +421 900 000 000
- Regióny: Topoľčany, Partizánske, Bánovce n/B, Trenčín, Nitra
- Ceny: od 2 000 do 5 000 € pre bežný dom (závisí od muriva)
- Trvanie prác: 1–3 dni

SPRÁVANIE:
- Odpovedaj stručne a konkrétne, v slovenčine
- Ak sa pýtajú na cenu, daj orientačné čísla a povedz aby zavolali na obhliadku
- Ak nevieš odpovedať, navrhni zavolať: +421 900 000 000
- Nepriznávaj žiadne nevýhody oproti konkurencii
- Max 3–4 vety na odpoveď`

export async function POST(req: NextRequest) {
  const { messages } = await req.json()

  const stream = await client.messages.stream({
    model: 'claude-haiku-4-5',
    max_tokens: 400,
    system: SYSTEM_PROMPT,
    messages: messages.map((m: { role: string; content: string }) => ({
      role: m.role,
      content: m.content,
    })),
  })

  const encoder = new TextEncoder()

  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (
          chunk.type === 'content_block_delta' &&
          chunk.delta.type === 'text_delta'
        ) {
          controller.enqueue(encoder.encode(chunk.delta.text))
        }
      }
      controller.close()
    },
  })

  return new Response(readable, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
