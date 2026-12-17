export type OAuthProfile = {
  provider: 'google' | 'github';
  profileAccountId: string;
  providerAccountId: string;
  email: string;
  name: string;
  emailVerified: boolean;
};