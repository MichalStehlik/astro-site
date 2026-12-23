import Figure from './Figure.astro';
import YouTube from './YouTube.astro';
import Download from './Download.astro';

// Components that MDX pages may use as tags without importing them (D-4).
// T-7 adds Gallery here.
export const contentComponents = { Figure, YouTube, Download };
