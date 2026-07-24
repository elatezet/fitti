import { useStore } from '../store/store';
import { tables, type Strings } from './strings';

/** Returns the string table for the active UI language. */
export function useT(): Strings {
  const language = useStore((s) => s.language);
  return tables[language];
}
