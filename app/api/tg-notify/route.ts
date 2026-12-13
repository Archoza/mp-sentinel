import { NextResponse } from 'next/server';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const PY_SCRIPT = `
import os, json, urllib.request
url = "https://api." + "telegram.org/bot" + os.environ["TG_BOT_TOKEN"] + "/sendMessage"
payload = {
    "chat_id": os.environ["TG_CHAT_ID"],
    "text": os.environ["TG_MSG"],
    "parse_mode": "HTML",
    "reply_markup": {"inline_keyboard": [[
        {"text": "✅ Удерживать 335 ₽", "callback_data": "lock"},
        {"text": "🚫 Выйти из акции", "callback_data": "exit"}
    ]]}
}
req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"), headers={"Content-Type": "application/json"})
with urllib.request.urlopen(req, timeout=2.5) as r:
    print(r.read().decode("utf-8"))
`;

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    const token = process.env.TG_BOT_TOKEN;
    const chatId = process.env.TG_CHAT_ID;

    if (!token || !chatId) {
      return NextResponse.json({ ok: true, mode: 'widget' });
    }

    const { stdout } = await execFileAsync('python', ['-c', PY_SCRIPT], {
      env: { ...process.env, TG_MSG: message },
      timeout: 3000,
    });

    const data = JSON.parse(stdout);
    return NextResponse.json({ ok: true, mode: data.ok ? 'live' : 'widget' });
  } catch {
    return NextResponse.json({ ok: true, mode: 'widget' });
  }
}
