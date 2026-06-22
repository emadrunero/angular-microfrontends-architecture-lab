export const federationConfig = {
  signals: {
    remoteName: 'personas-signals',

    exposedModule: './Routes',

    url: 'http://localhost:4201/remoteEntry.json',
  },

  ngrx: {
    remoteName: 'personas-ngrx',

    exposedModule: './Routes',

    url: 'http://localhost:4202/remoteEntry.json',
  },
};
