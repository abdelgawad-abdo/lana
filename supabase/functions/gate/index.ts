import { createClient } from 'npm:@supabase/supabase-js@2'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } })

const enc = new TextEncoder()
const hex = (b: Uint8Array) => Array.from(b).map((x) => x.toString(16).padStart(2, '0')).join('')
const unhex = (s: string) => new Uint8Array(s.match(/.{2}/g)!.map((h) => parseInt(h, 16)))

async function pbkdf2(pass: string, saltHex: string, iterations = 210000) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: unhex(saltHex), iterations, hash: 'SHA-256' },
    key,
    256,
  )
  return hex(new Uint8Array(bits))
}

const EMAILS: Record<string, string> = {
  abouda: 'abouda@ma-bayna.app',
  shosho: 'shosho@ma-bayna.app',
}

/* ---- حد المحاولات: قفل ١٥ دقيقة بعد ١٠ محاولات غلط، وتأخير تصاعدي بعد ٣ ---- */
const RL_WINDOW_MS = 15 * 60 * 1000
const RL_MAX_FAILS = 10
const RL_LOCK_MS = 15 * 60 * 1000
const RL_MAX_KEYS = 5000
type RL = { fails: number; first: number; until: number }
const FAILS = new Map<string, RL>()

function clientIp(req: Request) {
  const h = req.headers.get('x-forwarded-for') || req.headers.get('cf-connecting-ip') || ''
  return (h.split(',')[0] || '').trim() || 'unknown'
}
function prune(now: number) {
  if (FAILS.size <= RL_MAX_KEYS) return
  for (const [k, v] of FAILS) {
    if (v.until <= now && now - v.first > RL_WINDOW_MS) FAILS.delete(k)
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })
  if (req.method !== 'POST') return json({ error: 'method' }, 405)

  let body: any = {}
  try { body = await req.json() } catch { return json({ error: 'bad_json' }, 400) }

  const url = Deno.env.get('SUPABASE_URL')!
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } })

  const { data: gateRow, error: gateErr } = await admin
    .from('gate').select('id, pass_hash, salt').eq('id', 1).maybeSingle()
  if (gateErr) return json({ error: 'db', detail: gateErr.message }, 500)

  if (body.action === 'status') {
    return json({ ready: !!gateRow })
  }

  if (body.action !== 'open') return json({ error: 'action' }, 400)

  const ip = clientIp(req)
  const nowMs = Date.now()
  prune(nowMs)
  const rl = FAILS.get(ip)
  if (rl && rl.until > nowMs) {
    const wait = Math.ceil((rl.until - nowMs) / 1000)
    return new Response(JSON.stringify({ error: 'locked', retry_after: wait }), {
      status: 429,
      headers: { ...CORS, 'Content-Type': 'application/json', 'Retry-After': String(wait) },
    })
  }


  const who = String(body.who || '')
  const pass = String(body.pass || '')
  if (!EMAILS[who]) return json({ error: 'who' }, 400)
  if (pass.trim().length < 4) return json({ error: 'short' }, 400)

  if (!gateRow) {
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)))
    const hash = await pbkdf2(pass, salt)
    const { error } = await admin.from('gate').insert({ id: 1, pass_hash: hash, salt })
    if (error) return json({ error: 'db', detail: error.message }, 500)
  } else {
    const hash = await pbkdf2(pass, gateRow.salt)
    if (hash !== gateRow.pass_hash) {
      let cur = FAILS.get(ip)
      if (!cur || nowMs - cur.first > RL_WINDOW_MS) cur = { fails: 0, first: nowMs, until: 0 }
      cur.fails += 1
      if (cur.fails >= RL_MAX_FAILS) cur.until = nowMs + RL_LOCK_MS
      FAILS.set(ip, cur)
      const delay = cur.fails >= 3 ? Math.min(3000, 600 * Math.pow(2, cur.fails - 3)) : 600
      await new Promise((r) => setTimeout(r, delay))
      const left = Math.max(0, RL_MAX_FAILS - cur.fails)
      if (cur.until > nowMs) {
        const wait = Math.ceil((cur.until - nowMs) / 1000)
        return new Response(JSON.stringify({ error: 'locked', retry_after: wait }), {
          status: 429,
          headers: { ...CORS, 'Content-Type': 'application/json', 'Retry-After': String(wait) },
        })
      }
      return json({ error: 'wrong', tries_left: left }, 401)
    }
    FAILS.delete(ip)
  }

  const email = EMAILS[who]
  const { data: link, error: linkErr } = await admin.auth.admin.generateLink({
    type: 'magiclink',
    email,
  })
  if (linkErr || !link?.properties?.hashed_token) {
    return json({ error: 'link', detail: linkErr?.message || 'no token' }, 500)
  }

  const anon = createClient(url, anonKey, { auth: { persistSession: false } })
  const { data: verified, error: verifyErr } = await anon.auth.verifyOtp({
    token_hash: link.properties.hashed_token,
    type: 'magiclink',
  })
  if (verifyErr || !verified?.session) {
    return json({ error: 'verify', detail: verifyErr?.message || 'no session' }, 500)
  }

  return json({
    who,
    session: {
      access_token: verified.session.access_token,
      refresh_token: verified.session.refresh_token,
      expires_at: verified.session.expires_at,
      expires_in: verified.session.expires_in,
      user_id: verified.user?.id,
    },
  })
})

