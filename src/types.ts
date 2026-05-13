export * from './types/index';

export interface User {
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  location?: string;
  description?: string;
  verified?: boolean;
}
