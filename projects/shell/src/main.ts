import { initFederation } from '@angular-architects/native-federation';

initFederation('/federation.manifest.json')
  .catch(console.error)
  .then(() => import('./bootstrap'))
  .catch(console.error);
