// export const API_URL = 'http://192.168.1.104:8000/api'
// export const AI_URL = 'http://192.168.1.104:7000'

const API_CONFIG = {
  development: {
    API_URL: 'http://192.168.1.104:8000/api',
    AI_URL: 'http://192.168.1.104:7000'
  },
  production: {
    API_URL: 'http://ai-aklee.univ-setif.dz/api',
    AI_URL: 'http://api-aklee.univ-setif.dz'
  }
};

const getApiConfig = () => {
  return __DEV__ ? API_CONFIG.development : API_CONFIG.production;
};

export default getApiConfig();