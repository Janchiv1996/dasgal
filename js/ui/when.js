// Days in words, by the school's clock (UTC+8).
import { TT } from '../../content/text-teacher.js';

const UB = 8 * 3600000;
export const dayOf = ms => new Date(ms + UB).toISOString().slice(0, 10);      // '2026-12-25'
export const dateText = iso => { const d = new Date(Date.parse(iso) + (iso.length > 10 ? UB : 0)); return TT.months(d.getUTCMonth() + 1, d.getUTCDate()); };
export const lastText = days => (days === null ? TT.kids.never : days <= 0 ? TT.kids.today : days === 1 ? TT.kids.yesterday : TT.kids.ago(days));
