import fs from 'node:fs';

export interface SheetRow {
  rowNumber: number;
  component: string;
  scenarioId: string;
  title: string;
  automate: boolean;
  /**
   * True when the sheet marks the case as retired: a `status` (or `lifecycle`,
   * `state`) cell such as "Obsolete", or an `obsolete` / `deprecated` column
   * set to yes.
   */
  obsolete: boolean;
  raw: Record<string, string>;
}

const COMPONENT_KEYS = ['component', 'components', 'wc', 'tag', 'name'];
const ID_KEYS = ['id', 'test id', 'test_id', 'case id', 'case_id'];
const TITLE_KEYS = ['title', 'scenario', 'test case', 'test_case', 'description'];
const AUTOMATE_KEYS = ['automate', 'automation', 'playwright', 'e2e'];

// These columns are matched by their whole header. A substring match would
// catch "Automation status" as well, which is the automate column.
const STATUS_HEADERS = ['status', 'lifecycle', 'state'];
const OBSOLETE_FLAG_HEADERS = ['obsolete', 'deprecated'];
const OBSOLETE_STATUS_VALUES = [
  'obsolete',
  'deprecated',
  'removed',
  'deleted',
  'retired',
  'dropped',
];
const TRUTHY_VALUES = ['yes', 'y', 'true', '1', 'x'];

function normalizeHeader(header: string): string {
  return header.trim().toLowerCase();
}

function pickColumn(
  headers: string[],
  keys: string[]
): string | undefined {
  for (const header of headers) {
    const norm = normalizeHeader(header);
    if (keys.some((key) => norm.includes(key))) {
      return header;
    }
  }
  return undefined;
}

function parseAutomate(value: string): boolean {
  const v = value.trim().toLowerCase();
  if (!v) {
    return true;
  }
  if (['no', 'n', 'manual', 'skip', 'false', '0'].includes(v)) {
    return false;
  }
  return true;
}

function isObsolete(raw: Record<string, string>): boolean {
  return Object.entries(raw).some(([header, value]) => {
    const name = normalizeHeader(header);
    const cell = value.trim().toLowerCase();
    if (STATUS_HEADERS.includes(name)) {
      return OBSOLETE_STATUS_VALUES.includes(cell);
    }
    if (OBSOLETE_FLAG_HEADERS.includes(name)) {
      return TRUTHY_VALUES.includes(cell);
    }
    return false;
  });
}

/** Minimal RFC4180-style CSV line parser (handles quoted fields). */
function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (inQuotes) {
      if (char === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        current += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      fields.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  fields.push(current);
  return fields;
}

export function loadMasterSheet(csvPath: string): SheetRow[] {
  if (!fs.existsSync(csvPath)) {
    return [];
  }

  const lines = fs.readFileSync(csvPath, 'utf8').split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvLine(lines[0]);
  const componentCol = pickColumn(headers, COMPONENT_KEYS);
  const idCol = pickColumn(headers, ID_KEYS);
  const titleCol = pickColumn(headers, TITLE_KEYS);
  const automateCol = pickColumn(headers, AUTOMATE_KEYS);

  const rows: SheetRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const values = parseCsvLine(lines[i]);
    const raw: Record<string, string> = {};
    headers.forEach((header, idx) => {
      raw[header] = values[idx] ?? '';
    });

    const component = componentCol ? raw[componentCol] ?? '' : '';
    const scenarioId = idCol ? raw[idCol] ?? '' : `ROW-${i + 1}`;
    const title = titleCol ? raw[titleCol] ?? '' : component;
    const automate = automateCol
      ? parseAutomate(raw[automateCol] ?? '')
      : true;

    if (!component.trim()) {
      continue;
    }

    rows.push({
      rowNumber: i + 1,
      component: component.trim(),
      scenarioId: scenarioId.trim(),
      title: title.trim(),
      automate,
      obsolete: isObsolete(raw),
      raw,
    });
  }

  return rows;
}

export function sheetRowsForTag(rows: SheetRow[], tag: string): SheetRow[] {
  const slug = tag.replace(/^modus-wc-/, '');
  const patterns = [
    tag.toLowerCase(),
    slug.toLowerCase(),
    slug.replace(/-/g, ' ').toLowerCase(),
  ];

  // Exact match only. A substring match let "nav" match navbar and
  // side-navigation, and "table" match "table-of-contents".
  return rows.filter((row) => patterns.includes(row.component.toLowerCase()));
}
