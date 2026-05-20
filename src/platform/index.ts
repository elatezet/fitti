import type { PlatformAdapter } from './types';
import { webPlatform } from './web';

/**
 * The active platform adapter. Phase 2 will detect the Tauri runtime
 * (`'__TAURI_INTERNALS__' in window`) and swap in the desktop adapter.
 */
export const platform: PlatformAdapter = webPlatform;

export type { PlatformAdapter };
