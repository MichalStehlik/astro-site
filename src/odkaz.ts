// Pomocná funkce: vyrobí odkaz s ohledem na "base" z astro.config.mjs.
// Bez ní by odkazy typu "/aktuality/" po nasazení do podsložky /astro-site přestaly fungovat.
export function odkaz(cesta: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${cesta}`;
}
