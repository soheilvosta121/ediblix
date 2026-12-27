import type { Status } from '@/data/sample';
import { colors } from '@/theme';

import type { IconName } from './icons';

export const statusStyle: Record<Status, { icon: IconName; color: string; label: string }> = {
  ok: { icon: 'statusOk', color: colors.ok, label: 'No conflict' },
  warn: { icon: 'statusWarn', color: colors.warn, label: 'Caution' },
  block: { icon: 'statusBlock', color: colors.block, label: 'Avoid' },
};
