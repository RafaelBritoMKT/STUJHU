export type CloudState<T> = {
  ok: boolean;
  configured?: boolean;
  exists?: boolean;
  data?: T | null;
  version?: number;
  updatedAt?: string | null;
  error?: string;
};

export async function loadCloudState<T>(dataset: string): Promise<CloudState<T>> {
  try {
    const response = await fetch(`/api/admin/state?dataset=${encodeURIComponent(dataset)}`, {
      cache: 'no-store',
    });
    return (await response.json().catch(() => ({ ok: false }))) as CloudState<T>;
  } catch {
    return { ok: false, configured: false, error: 'network' };
  }
}

export async function deleteCloudState(dataset: string): Promise<void> {
  try {
    await fetch(`/api/admin/state?dataset=${encodeURIComponent(dataset)}`, { method: 'DELETE' });
  } catch {
    // A remoção local já aconteceu; a nuvem pode ser limpa depois se estiver offline.
  }
}

export async function saveCloudState<T>(dataset: string, data: T, baseVersion: number): Promise<CloudState<T>> {
  try {
    const response = await fetch('/api/admin/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dataset, data, baseVersion }),
    });
    return (await response.json().catch(() => ({ ok: false }))) as CloudState<T>;
  } catch {
    return { ok: false, configured: false, error: 'network' };
  }
}
