import { datadogRum } from '@datadog/browser-rum';
import { reactPlugin } from '@datadog/browser-rum-react';

datadogRum.init({
    applicationId: '2597ebd0-32a3-45c6-9e19-b9c52f487551',
    clientToken: 'pub49747b743af0df8e76c9e1aff64f80f1',
    site: 'us5.datadoghq.com',
    service: 'login-auth',
    env: 'prod',
    
    // Specify a version number to identify the deployed version of your application in Datadog
    version: '1.0.0',
    sessionSampleRate:  100,
    sessionReplaySampleRate: 20,
    defaultPrivacyLevel: 'mask-user-input',
    trackUserInteractions: true,
    trackResources: true,
    trackLongTasks: true,
    plugins: [reactPlugin({ router: true })],
});
// Iniciar session replay
datadogRum.startSessionReplayRecording();

// Funciones helper exportadas
export const setAnalyticsUser = (user) => {
    try {
        datadogRum.setUser(user);
    } catch (error) {
        console.warn('Error setting user:', error);
    }
};

export const addAnalyticsContext = (key, value) => {
    try {
        // Usar setGlobalContextProperty en lugar de addGlobalContext
        datadogRum.setGlobalContextProperty(key, value);
    } catch (error) {
        console.warn('Error adding context:', error);
    }
};

export const isAnalyticsEnabled = () => {
    return true; // Siempre habilitado
};