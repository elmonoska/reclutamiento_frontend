import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import type { TApiResponseCandidateProfile } from "../types/api.type";
import { getMyCandidateProfile } from "../api/candidate";
import { useAuth } from "./AuthContext";
import { USER_ROLES } from "../constants/auth";

type TCandidateProfileContext = {
    profileData: TApiResponseCandidateProfile | null;
    refreshProfile: () => Promise<void>;
    isCheckingProfile: boolean;
};

type TCandidateProfileProvider = {
    children: ReactNode
}

const CandidateProfileContext = createContext<TCandidateProfileContext | undefined>(undefined);

export function CandidateProfileProvider({ children }: TCandidateProfileProvider) {
    const { isAuthenticated, user } = useAuth();
    const [profileData, setProfileData] = useState<TApiResponseCandidateProfile | null>(null);
    const [isCheckingProfile, setIsCheckingProfile] = useState(true);

    const refreshProfile = useCallback(async () => {
        if (!user?.id_user) return;
        
        setIsCheckingProfile(true)
        try {
            const res = await getMyCandidateProfile();
            if (res.success) {
                setProfileData(res.data);
            }
        } catch (error) {
            console.error("Error al refrescar el perfil:", error);
        } finally {
            setIsCheckingProfile(false)
        }
    }, [user?.id_user]);

    useEffect(() => {
        if (!isAuthenticated || user?.role?.name !== USER_ROLES.CANDIDATE || !user?.id_user) {
            setProfileData(null);
            setIsCheckingProfile(false);
            return;
        }

        if (profileData && profileData.profile?.id_user === user.id_user) {
            setIsCheckingProfile(false);
            return;
        }

        refreshProfile();
    }, [isAuthenticated, user?.id_user, user?.role?.name, refreshProfile]);

    return (
        <CandidateProfileContext.Provider value={{ profileData, refreshProfile, isCheckingProfile }}>
            {children}
        </CandidateProfileContext.Provider>
    );
}

export function useCandidateProfile() {
    const ctx = useContext(CandidateProfileContext);
    if (!ctx) throw new Error("useCandidateProfile debe usarse dentro de CandidateProfileProvider");
    return ctx;
}


