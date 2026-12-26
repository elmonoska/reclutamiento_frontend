import { Navigate, Outlet, useLocation} from 'react-router'
import Footer from "../components/Footer";
import NavbarAuth from '../components/NavbarAuth';
import { useAuth } from '../contexts/AuthContext';
import { CandidateProfileProvider, useCandidateProfile } from '../contexts/CandidateProfileContext';
import { USER_ROLES } from '../constants/auth';

function CandidateLayoutContent() {
    const { isAuthenticated, isLoading, user } = useAuth();
    const { profileData, isCheckingProfile } = useCandidateProfile();
    const location = useLocation();

    if (isLoading || isCheckingProfile) return (<h1>Cargando...</h1>)

    if (!isAuthenticated) return <Navigate to="/auth/iniciar-sesion" />

    if (user?.role?.name !== USER_ROLES.CANDIDATE) return <Navigate to="/panel" />

    // si no esta completo el perfil del candidato y no esta en la ruta de completar perfil lo redirije ahi
    const onCompleteProfile = location.pathname === '/candidato/completar-perfil';
    const hasProfile = profileData && profileData.profileComplete;
    if (!hasProfile && !onCompleteProfile) {
        return <Navigate to="/candidato/completar-perfil" replace />
    }

    return (
        <div className="flex flex-col gap-2 h-dvh">
            <NavbarAuth />
            <main className="grow w-full max-w-4xl m-auto">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default function CandidateLayout() {
    return (
        <CandidateProfileProvider>
            <CandidateLayoutContent />
        </CandidateProfileProvider>
    )
}

