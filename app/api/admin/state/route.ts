export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const DATASET_PATTERN = /^[a-zA-Z0-9_-]{1,80}$/;
const MAX_BODY_BYTES = 4_000_000;

type AdminStateRow = {
  dataset_key: string;
  data: unknown;
  version: number;
  updated_at: string;
};

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

function supabaseConfig() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ''), key };
}

async function supabaseFetch(path: string, init: RequestInit = {}) {
  const config = supabaseConfig();
  if (!config) return null;
  return fetch(`${config.url}/rest/v1/${path}`, {
    ...init,
    cache: 'no-store',
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${config.key}`,
      'Content-Type': 'application/json',
      ...(init.headers ?? {}),
    },
  });
}

async function readRow(dataset: string) {
  const response = await supabaseFetch(
    `admin_state?dataset_key=eq.${encodeURIComponent(dataset)}&select=dataset_key,data,version,updated_at&limit=1`,
  );
  if (!response) return { configured: false as const };
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    return { configured: true as const, error: detail, status: response.status };
  }
  const rows = (await response.json()) as AdminStateRow[];
  return { configured: true as const, row: rows[0] ?? null };
}

function setupError(status = 503) {
  return json({ ok: false, configured: false, error: 'cloud_not_ready' }, status);
}

export async function GET(request: Request) {
  const dataset = new URL(request.url).searchParams.get('dataset') ?? '';
  if (dataset === '__health__') {
    const result = await readRow('original');
    if (!result.configured || 'error' in result) return setupError();
    return json({ ok: true, configured: true });
  }
  if (!DATASET_PATTERN.test(dataset)) return json({ ok: false, error: 'invalid_dataset' }, 400);

  const result = await readRow(dataset);
  if (!result.configured || 'error' in result) return setupError();
  if (!result.row) return json({ ok: true, configured: true, exists: false, data: null, version: 0, updatedAt: null });
  return json({
    ok: true,
    configured: true,
    exists: true,
    data: result.row.data,
    version: result.row.version,
    updatedAt: result.row.updated_at,
  });
}

export async function PUT(request: Request) {
  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > MAX_BODY_BYTES) return json({ ok: false, error: 'payload_too_large' }, 413);

  let body: { dataset?: unknown; data?: unknown; baseVersion?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const dataset = typeof body.dataset === 'string' ? body.dataset : '';
  if (!DATASET_PATTERN.test(dataset)) return json({ ok: false, error: 'invalid_dataset' }, 400);
  if (body.data === undefined || body.data === null || typeof body.data !== 'object') {
    return json({ ok: false, error: 'invalid_data' }, 400);
  }
  if (JSON.stringify(body.data).length > MAX_BODY_BYTES) return json({ ok: false, error: 'payload_too_large' }, 413);

  const baseVersion = typeof body.baseVersion === 'number' ? body.baseVersion : 0;
  const current = await readRow(dataset);
  if (!current.configured || 'error' in current) return setupError();

  if (current.row && current.row.version !== baseVersion) {
    return json({
      ok: false,
      error: 'version_conflict',
      exists: true,
      data: current.row.data,
      version: current.row.version,
      updatedAt: current.row.updated_at,
    }, 409);
  }

  const nextVersion = (current.row?.version ?? 0) + 1;
  const payload = {
    dataset_key: dataset,
    data: body.data,
    version: nextVersion,
    updated_at: new Date().toISOString(),
  };

  const response = current.row
    ? await supabaseFetch(
        `admin_state?dataset_key=eq.${encodeURIComponent(dataset)}&version=eq.${current.row.version}`,
        {
          method: 'PATCH',
          headers: { Prefer: 'return=representation' },
          body: JSON.stringify(payload),
        },
      )
    : await supabaseFetch('admin_state', {
        method: 'POST',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify(payload),
      });

  if (!response) return setupError();
  if (!response.ok) return setupError(502);
  const rows = (await response.json().catch(() => [])) as AdminStateRow[];
  if (!rows[0]) {
    const latest = await readRow(dataset);
    if (latest.configured && !('error' in latest) && latest.row) {
      return json({
        ok: false,
        error: 'version_conflict',
        exists: true,
        data: latest.row.data,
        version: latest.row.version,
        updatedAt: latest.row.updated_at,
      }, 409);
    }
    return setupError(502);
  }

  return json({ ok: true, configured: true, exists: true, version: rows[0].version, updatedAt: rows[0].updated_at });
}

export async function DELETE(request: Request) {
  const dataset = new URL(request.url).searchParams.get('dataset') ?? '';
  if (!DATASET_PATTERN.test(dataset) || dataset === 'original' || dataset === 'accounts') {
    return json({ ok: false, error: 'invalid_dataset' }, 400);
  }
  const response = await supabaseFetch(`admin_state?dataset_key=eq.${encodeURIComponent(dataset)}`, {
    method: 'DELETE',
    headers: { Prefer: 'return=minimal' },
  });
  if (!response) return setupError();
  if (!response.ok) return setupError(502);
  return json({ ok: true, configured: true });
}
