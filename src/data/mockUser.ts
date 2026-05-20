export const mockUser = {
  name: 'Kari Nordmann',
  email: 'kari.nordmann@eksempel.kommune.no',
  municipality: 'Eksempel kommune',
  department: 'Integrering og bosetting',
  role: 'Saksbehandler tilskudd',
  employeeId: 'ENH-2847',
  phone: '+47 12 34 56 78',
  roles: ['Saksbehandler tilskudd', 'Lesetilgang kontroll', 'Assist-bruker'],
  stats: {
    ownCases: 0, // filled dynamically if needed
    openTasks: 4,
    lastLogin: '2025-05-20 08:42',
  },
};

export type MockUser = typeof mockUser;
