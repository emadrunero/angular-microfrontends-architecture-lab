const {
  withNativeFederation,
  shareAll,
} = require("@angular-architects/native-federation/config");

module.exports = withNativeFederation({
  name: "shell",

  remotes: {
    "personas-signals": "http://localhost:4201/remoteEntry.json",
    "personas-ngrx": "http://localhost:4202/remoteEntry.json",
  },

  shared: {
    ...shareAll({
      "@angular/core": { singleton: true, strictVersion: true },
      "@angular/common": { singleton: true, strictVersion: true },
      "@angular/router": { singleton: true, strictVersion: true },

      "@ngrx/store": { singleton: true, strictVersion: true },
      "@ngrx/effects": { singleton: true, strictVersion: true },
      "@ngrx/store-devtools": { singleton: true, strictVersion: true },
    }),
  },

  skip: [
    "rxjs/ajax",
    "rxjs/fetch",
    "rxjs/testing",
    "rxjs/webSocket",
    // Add further packages you don't need at runtime
  ],

  // Please read our FAQ about sharing libs:
  // https://shorturl.at/jmzH0
});
