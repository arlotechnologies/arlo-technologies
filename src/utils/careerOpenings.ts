import type { IPosition } from '@/interface';
import getMarkDownData from '@/utils/getMarkDownData';

const hyderabadDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function isCareerPositionOpen(
  position: Pick<IPosition, 'status' | 'expirationDate'>,
  now: Date = new Date(),
) {
  if (typeof position.status !== 'string' || position.status.trim().toLowerCase() !== 'open') return false;
  if (position.expirationDate == null || position.expirationDate === '') return true;
  if (typeof position.expirationDate !== 'string') return false;
  const deadline = position.expirationDate.trim();
  if (!deadline) return true;
  // Interpret calendar dates explicitly so the deployment server's timezone cannot shift the deadline.
  const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(deadline) ? `${deadline}T00:00:00Z` : `${deadline} UTC`);
  if (!Number.isFinite(parsed.getTime())) return false;
  const local = Object.fromEntries(hyderabadDate.formatToParts(now).map(({ type, value }) => [type, value]));
  return parsed.toISOString().slice(0, 10) >= `${local.year}-${local.month}-${local.day}`;
}

export function getOpenCareerPositions(now: Date = new Date()) {
  return getMarkDownData<IPosition & Record<string, unknown>>('src/data/career')
    .filter((position) => isCareerPositionOpen(position, now));
}
