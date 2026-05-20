import { useMemo, useState } from 'react';

import { ProfilePage } from './pages/ProfilePage';
import { TilskuddssakForPerson } from './pages/TilskuddssakForPerson';
import { getOwnCases, mockCases } from './data/mockCase';

type AppView = 'app' | 'profile';

export function App() {
  const [view, setView] = useState<AppView>('app');
  const [demoResetKey, setDemoResetKey] = useState(0);
  const [caseCount, setCaseCount] = useState(() => getOwnCases(mockCases).length);

  const ownCaseCount = useMemo(() => caseCount, [caseCount]);

  function resetTestData() {
    setDemoResetKey((key) => key + 1);
    setCaseCount(getOwnCases(mockCases).length);
    setView('app');
  }

  if (view === 'profile') {
    return (
      <ProfilePage
        ownCaseCount={ownCaseCount}
        onBack={() => setView('app')}
        onResetTestData={resetTestData}
      />
    );
  }

  return (
    <TilskuddssakForPerson
      key={demoResetKey}
      onOpenProfile={() => setView('profile')}
      onOwnCaseCountChange={setCaseCount}
    />
  );
}
