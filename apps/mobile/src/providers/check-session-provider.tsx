import { useQueryClient } from '@tanstack/react-query';
import { File, Paths } from 'expo-file-system';
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

import { AUDIT_LOG_KEY } from '@/hooks/use-audit-log';
import type { MrzKey } from '@/lib/mrz';
import type { ChipRead } from '@/services/passport-reader';

export type CapturedPhoto = {
  uri: string;
  base64: string;
};

type CheckSessionState = {
  startedAt: number | null;
  revision: number;
  mrz: (MrzKey & { issuingState: string }) | null;
  chip: ChipRead | null;
  chipError: string | null;
  pagePhoto: CapturedPhoto | null;
  livePhoto: CapturedPhoto | null;
};

type CheckSessionValue = CheckSessionState & {
  start: () => void;
  patch: (next: Partial<CheckSessionState>) => void;
  reset: () => void;
  discardPhoto: (mode: 'page' | 'live', uri: string) => void;
};

const emptyState: CheckSessionState = {
  startedAt: null,
  revision: 0,
  mrz: null,
  chip: null,
  chipError: null,
  pagePhoto: null,
  livePhoto: null,
};

const CheckSessionContext = createContext<CheckSessionValue | null>(null);

function isCacheUri(uri: string) {
  const cachePrefix = `${Paths.cache.uri.replace(/\/$/, '')}/`;
  return uri.startsWith(cachePrefix);
}

export function removeCachedPhoto(photo: CapturedPhoto | null): boolean {
  try {
    if (!(photo && isCacheUri(photo.uri))) {
      return false;
    }
    const file = new File(photo.uri);
    if (file.exists) {
      file.delete();
    }
    return true;
  } catch {
    return false;
  }
}

export function CheckSessionProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<CheckSessionState>(emptyState);
  const current = useRef(state);
  const queryClient = useQueryClient();

  const value = useMemo<CheckSessionValue>(() => {
    const replace = (next: CheckSessionState) => {
      const previous = current.current;
      for (const photo of [previous.pagePhoto, previous.livePhoto]) {
        if (
          photo &&
          photo.uri !== next.pagePhoto?.uri &&
          photo.uri !== next.livePhoto?.uri
        ) {
          removeCachedPhoto(photo);
        }
      }
      current.current = next;
      setState(next);
    };
    const clearResults = () => {
      queryClient
        .cancelQueries({ queryKey: ['verify'] })
        .catch(() => undefined);
      queryClient.removeQueries({ queryKey: ['verify'] });
    };
    return {
      ...state,
      start: () => {
        clearResults();
        replace({ ...emptyState, startedAt: Date.now() });
      },
      patch: (next) => {
        clearResults();
        replace({
          ...current.current,
          ...next,
          revision: current.current.revision + 1,
        });
      },
      reset: () => {
        clearResults();
        replace(emptyState);
        queryClient
          .invalidateQueries({ queryKey: AUDIT_LOG_KEY })
          .catch(() => undefined);
      },
      discardPhoto: (mode, uri) => {
        const key = mode === 'page' ? 'pagePhoto' : 'livePhoto';
        if (current.current[key]?.uri !== uri) {
          return;
        }
        clearResults();
        replace({
          ...current.current,
          [key]: null,
          revision: current.current.revision + 1,
        });
      },
    };
  }, [state, queryClient]);

  return (
    <CheckSessionContext.Provider value={value}>
      {children}
    </CheckSessionContext.Provider>
  );
}

export function useCheckSession() {
  const context = useContext(CheckSessionContext);
  if (!context) {
    throw new Error('useCheckSession must be used inside CheckSessionProvider');
  }
  return context;
}
