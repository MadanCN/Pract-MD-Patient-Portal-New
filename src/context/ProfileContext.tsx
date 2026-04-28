import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, collection, getDocs, onSnapshot, updateDoc } from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Profile, UserAccount } from '../types';

interface ProfileContextType {
  user: User | null;
  account: UserAccount | null;
  activeProfile: Profile | null;
  loading: boolean;
  isProfileSwitcherVisible: boolean;
  switchProfile: (profileId: string) => Promise<void>;
  refreshAccount: () => Promise<void>;
  updateOnboarding: (data: { hasSeenWelcome?: boolean; onboardingStep?: number }) => Promise<void>;
  updateProfile: (profileId: string, data: Partial<Profile>) => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [account, setAccount] = useState<UserAccount | null>(null);
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  // App Flow Controller Logic: 
  // Rule 4: If only ONE profile exists, switcher is hidden.
  // Rule 1, 3: If multiple profiles exist, switcher is visible.
  const isProfileSwitcherVisible = (account?.profiles?.length || 0) > 1;

  useEffect(() => {
    let unsubSnap: (() => void) | null = null;
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (unsubSnap) {
        unsubSnap();
        unsubSnap = null;
      }
      
      if (u) {
        unsubSnap = onSnapshot(doc(db, "users", u.uid), async (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            const profilesSnap = await getDocs(collection(db, "users", u.uid, "profiles"));
            const profiles = profilesSnap.docs.map(d => ({ id: d.id, ...d.data() })) as Profile[];
            
            const acc: UserAccount = {
              uid: u.uid,
              email: u.email || "",
              profiles: profiles,
              activeProfileId: data.activeProfileId,
              hasSeenWelcome: data.hasSeenWelcome || false,
              onboardingStep: data.onboardingStep || 0
            };
            setAccount(acc);
            
            const active = profiles.find(p => p.id === data.activeProfileId) || profiles[0] || null;
            setActiveProfile(active);
          } else {
            setAccount(null);
            setActiveProfile(null);
          }
          setLoading(false);
        });
      } else {
        setAccount(null);
        setActiveProfile(null);
        setLoading(false);
      }
    });

    return () => {
      unsubscribe();
      if (unsubSnap) unsubSnap();
    };
  }, []);

  const switchProfile = async (profileId: string) => {
    if (user && account) {
      try {
        await updateDoc(doc(db, "users", user.uid), {
          activeProfileId: profileId
        });
        // onSnapshot will pick up the change and update accounting/activeProfile
      } catch (error) {
        console.error("Error switching profile:", error);
      }
    }
  };

  const refreshAccount = async () => {
    if (user) {
      const docSnap = await getDoc(doc(db, "users", user.uid));
      if (docSnap.exists()) {
        const data = docSnap.data();
        const profilesSnap = await getDocs(collection(db, "users", user.uid, "profiles"));
        const profiles = profilesSnap.docs.map(d => ({ id: d.id, ...d.data() })) as Profile[];
        
        const acc: UserAccount = {
          uid: user.uid,
          email: user.email || "",
          profiles: profiles,
          activeProfileId: data.activeProfileId,
          hasSeenWelcome: data.hasSeenWelcome || false,
          onboardingStep: data.onboardingStep || 0
        };
        setAccount(acc);
        const active = profiles.find(p => p.id === data.activeProfileId) || profiles[0] || null;
        setActiveProfile(active);
      }
    }
  };

  const updateOnboarding = async (data: { hasSeenWelcome?: boolean; onboardingStep?: number }) => {
    if (user) {
      try {
        await updateDoc(doc(db, "users", user.uid), data);
      } catch (error) {
        console.error("Error updating onboarding:", error);
      }
    }
  };

  const updateProfile = async (profileId: string, data: Partial<Profile>) => {
    if (user) {
      try {
        await updateDoc(doc(db, "users", user.uid, "profiles", profileId), data);
      } catch (error) {
        console.error("Error updating profile:", error);
      }
    }
  };

  return (
    <ProfileContext.Provider value={{ 
      user, 
      account, 
      activeProfile, 
      loading, 
      isProfileSwitcherVisible,
      switchProfile, 
      refreshAccount, 
      updateOnboarding, 
      updateProfile 
    }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
}
