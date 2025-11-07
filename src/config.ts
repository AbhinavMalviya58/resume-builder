// Environment Variables Type
type EnvVariables = {
  VITE_GEMINI_API_KEY: string;
  VITE_API_BASE_URL: string;
};

// Get environment variables with type safety
export const env = {
  geminiApiKey: import.meta.env.VITE_GEMINI_API_KEY as string,
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
} as const;

// Validate required environment variables
if (!env.geminiApiKey) {
  console.error('Missing required environment variable: VITE_GEMINI_API_KEY');
}

// Export configuration object
export const config = {
  // API Configuration
  api: {
    baseUrl: env.apiBaseUrl,
    endpoints: {
      generateResume: '/resume/generate',
      analyzeResume: '/resume/analyze',
      saveResume: '/resume/save',
    },
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${env.geminiApiKey}`,
    },
  },
  
  // Feature Flags
  features: {
    enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    debugMode: import.meta.env.VITE_DEBUG_MODE === 'true',
  },
};
