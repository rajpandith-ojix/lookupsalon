// Browser environment configuration mirroring .env (static HTML/JS without a bundler)
export const ENV = {
  WHATSAPP_COUNTRY_CODE: '91',
  WHATSAPP_NUMBER: '9538367122',
};

export async function loadEnvConfig() {
  try {
    const res = await fetch('.env', { cache: 'no-store' });
    if (!res.ok) return ENV;
    const text = await res.text();
    const parsed = { ...ENV };
    text.split(/\r?\n/).forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) return;
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim();
      if (key && val) parsed[key] = val;
    });
    return parsed;
  } catch {
    return ENV;
  }
}
