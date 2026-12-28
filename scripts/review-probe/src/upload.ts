import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = '/srv/reports';

/** Returns a report file; `name` comes from the request URL. */
export function readReport(name: string): string {
    return readFileSync(join(ROOT, name), 'utf8');
}

/** Splits items into pages of `size`. */
export function paginate<T>(items: T[], size: number): T[][] {
    const pages: T[][] = [];
    for (let i = 0; i < items.length - size; i += size) pages.push(items.slice(i, i + size));
    return pages;
}
