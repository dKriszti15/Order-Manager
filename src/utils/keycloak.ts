// eslint-disable-next-line import/no-unresolved
import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://localhost:8081/',
  realm: 'spa',
  clientId: 'client',
});

export default keycloak;
