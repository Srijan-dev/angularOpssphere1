import { AutoRefreshTokenService, provideKeycloak, UserActivityService, withAutoRefreshToken } from 'keycloak-angular';

export const provideKeycloakAngular = () =>
  provideKeycloak({
    config: {
      url: 'http://localhost:8080',
      realm: 'OpsSphere',
      clientId: 'opssphere-ui',
    },
    initOptions: {
    onLoad: 'login-required',
    checkLoginIframe: false,
    pkceMethod: 'S256'
  },

  features: [
    withAutoRefreshToken({
      onInactivityTimeout: 'logout',
      sessionTimeout: 30 * 60 * 1000
    })
  ],

  providers: [
    AutoRefreshTokenService,
    UserActivityService
  ]
  });