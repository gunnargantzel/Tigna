import { useMemo, useState } from 'react';

import { ProfilePage } from './pages/ProfilePage';
import { TilskuddssakForPerson } from './pages/TilskuddssakForPerson';
import { getOwnCases, mockCases } from './data/mockCase';

type AppView = 'app' | 'profile';

export function App() {
  const [view, setView] = useState<AppView>('app');
  const [caseCount, setCaseCount] = useState(() => getOwnCases(mockCases).length);

  const ownCaseCount = useMemo(() => caseCount, [caseCount]);

  if (view === 'profile') {
    return <ProfilePage ownCaseCount={ownCaseCount} onBack={() => setView('app')} />;
  }

  return (
    <TilskuddssakForPerson
      onOpenProfile={() => setView('profile')}
      onOwnCaseCountChange={setCaseCount}
    />
  );
}
