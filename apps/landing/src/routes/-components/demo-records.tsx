import { createContext, type ReactNode, useContext, useState } from 'react';

export type DemoRecord = {
  id: number;
  caseName: string;
  action: 'Admit' | 'Refer to secondary';
  reason: string | null;
  time: string;
};

type RecordsValue = {
  records: DemoRecord[];
  add: (record: Omit<DemoRecord, 'id' | 'time'>) => void;
};

const RecordsContext = createContext<RecordsValue>({
  records: [],
  add: () => undefined,
});

export function DemoRecordsProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<DemoRecord[]>([]);

  const add: RecordsValue['add'] = (record) => {
    const time = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setRecords((current) => [
      { ...record, id: current.length + 1, time },
      ...current,
    ]);
  };

  return (
    <RecordsContext.Provider value={{ records, add }}>
      {children}
    </RecordsContext.Provider>
  );
}

export function useDemoRecords() {
  return useContext(RecordsContext);
}
