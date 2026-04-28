
export interface Profile {
  id: string;
  firstName: string;
  lastName: string;
  dob: string;
  type: 'myself' | 'dependent';
  relationship?: string;
  needs: string[];
  location: string;
  mobile: string;
  hasSeenTour?: boolean;
}

export interface UserAccount {
  uid: string;
  email: string;
  profiles: Profile[];
  activeProfileId: string;
  hasSeenWelcome?: boolean;
  hasSeenTour?: boolean;
  onboardingStep?: number;
}
