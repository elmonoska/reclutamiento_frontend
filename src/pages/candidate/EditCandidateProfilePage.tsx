import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import { saveCandidateProfile } from "../../api/candidate";
import { useAuth } from "../../contexts/AuthContext";
import { useCandidateProfile } from "../../contexts/CandidateProfileContext";
import { useCatalogs } from "../../contexts/CatalogContext";
import type { TCandidateProfileForm } from "../../types/form.type";
import { buildCandidateProfileFormData } from "../../utils/candidate-profile";

export default function EditCandidateProfilePage() {
    const { id } = useParams();
    const { user } = useAuth();
    const { profileData, refreshProfile } = useCandidateProfile();
    const formValues: TCandidateProfileForm = {
        phone: profileData?.profile?.phone || "",
        headline: profileData?.profile?.headline || "",
        summary: profileData?.profile?.summary || "",
        id_state: profileData?.profile?.id_state || "",
        id_education_level: profileData?.profile?.id_education_level || "",
        id_experience_level: profileData?.profile?.id_experience_level || "",
        id_work_model: profileData?.profile?.id_work_model || "",
        expected_salary: profileData?.profile?.expected_salary || "",
        linkedin_url: profileData?.profile?.linkedin_url || "",
        github_url: profileData?.profile?.github_url || "",
        portfolio_url: profileData?.profile?.portfolio_url || "",
    }
    const { catalogs} = useCatalogs();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors, isValid, isSubmitting } } = useForm<TCandidateProfileForm>({ mode: 'onChange', values: formValues });
    const hasResume = Boolean(profileData?.resume);

    if (String(user?.id_user) !== id) return <Navigate to="/candidato" replace />;

    async function onSubmit(values: TCandidateProfileForm) {
        const file = values.resume?.[0];
        if (file) {
            if (file.type !== 'application/pdf') { toast.error('Solo se permiten archivos PDF'); return; }
            if (file.size > 1024 * 1024) { toast.error('El CV no debe superar 1MB'); return; }
        }

        const fd = buildCandidateProfileFormData(values, file);

        const res = await saveCandidateProfile(fd);
        if (!res.success) { toast.error(res.message); return; }
        await refreshProfile();
        toast.success(res.message);
        navigate('/candidato', { replace: true });
    }

    return (
        <div className="py-8 px-4 max-w-4xl mx-auto">
            <Link to="/candidato" className="inline-block text-sm font-medium text-blue-500 hover:text-blue-600 transition mb-6">&larr; Volver a mi perfil</Link>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Editar perfil</h1>
                <p className="mt-2 text-gray-500">Actualiza tu informacion profesional.</p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl shadow-lg p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Telefono */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Telefono *</label>
                            <input {...register('phone', { required: 'El Telefono es obligatorio' })} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                            {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
                        </div>
                        {/* Titulo profesional */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Titulo profesional *</label>
                            <input {...register('headline', { required: 'El Titulo profesional es obligatorio' })} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                            {errors.headline && <p className="mt-1 text-sm text-red-500">{errors.headline.message}</p>}
                        </div>
                    </div>

                    {/* resumen profesional */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Resumen profesional *</label>
                        <textarea {...register('summary', { required: 'El resumen es obligatorio' })} rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                        {errors.summary && <p className="mt-1 text-sm text-red-500">{errors.summary.message}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* estado */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Estado *</label>
                            <select {...register('id_state', { required: 'Selecciona un estado', valueAsNumber: true })} className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                                <option value="">Selecciona</option>
                                {catalogs.states.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>
                        {/* nivel educativo */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Nivel educativo *</label>
                            <select {...register('id_education_level', { required: 'Selecciona un nivel', valueAsNumber: true })} className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                                <option value="">Selecciona</option>
                                {catalogs.educationLevels.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>
                        {/* nivel de experiencia */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Nivel de experiencia *</label>
                            <select {...register('id_experience_level', { required: 'Selecciona un nivel', valueAsNumber: true })} className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                                <option value="">Selecciona</option>
                                {catalogs.experienceLevels.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>
                        {/* modalidad preferida */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Modalidad preferida *</label>
                            <select {...register('id_work_model', { required: 'Selecciona una modalidad', valueAsNumber: true })} className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                                <option value="">Selecciona</option>
                                {catalogs.workModels.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* expectativa salarial */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Expectativa salarial (opcional)</label>
                            <input type="number" min={0} {...register('expected_salary', { setValueAs: v => v === '' ? '' : Number(v) })} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                        </div>
                        {/* cv */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">CV (PDF, max. 1MB) {hasResume ? '- opcional para reemplazar' : '*'}</label>
                            <input type="file" accept="application/pdf,.pdf" {...register('resume')} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-sm" />
                            {hasResume && <p className="mt-1 text-xs text-gray-500">Actual: {profileData?.resume?.original_name}. Si subes uno nuevo, reemplazara el actual.</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* link de linkedin */}
                        <div><label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn (opcional)</label><input {...register('linkedin_url')} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="https://..." /></div>
                        {/* link de github */}
                        <div><label className="block text-sm font-medium text-gray-700 mb-2">GitHub (opcional)</label><input {...register('github_url')} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="https://..." /></div>
                        {/* link de portafolio */}
                        <div><label className="block text-sm font-medium text-gray-700 mb-2">Portafolio (opcional)</label><input {...register('portfolio_url')} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="https://..." /></div>
                    </div>

                    {/* boton guardar cambios */}
                    <button type="submit" disabled={!isValid || isSubmitting} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition disabled:bg-blue-200 disabled:cursor-not-allowed cursor-pointer">
                        {isSubmitting ? 'Guardando...' : 'Guardar cambios'}
                    </button>
                </form>
            </div>
        </div>
    );
}

