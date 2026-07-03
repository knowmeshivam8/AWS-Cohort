import { Amplify } from 'aws-amplify';

// In a real application, these should come from environment variables.
// We are leaving them empty/placeholder here since they will be generated 
// by the CDK deployment.
const awsConfig = {
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_USER_POOL_ID || '',
      userPoolClientId: process.env.NEXT_PUBLIC_USER_POOL_CLIENT_ID || '',
    },
  },
};

Amplify.configure(awsConfig, { ssr: true });

export default function ConfigureAmplifyClientSide() {
  return null;
}
