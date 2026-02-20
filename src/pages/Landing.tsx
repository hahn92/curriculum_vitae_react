import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ArrowRight, Linkedin, Loader2 } from 'lucide-react';
import { fetchLinkedInProfile } from '../services/linkedInService';
import { useCVStore } from '../store/useCVStore';

export default function Landing() {
    const [linkedinUrl, setLinkedinUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // Si está vacío pero el usuario le da a generar (asumimos que quiere entrar manual)
        if (!linkedinUrl.trim()) {
            navigate('/editor');
            return;
        }

        setIsLoading(true);
        try {
            await fetchLinkedInProfile(linkedinUrl);
            navigate('/editor'); // Redirige al editor si la carga de datos fue exitosa
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleStartEmpty = () => {
        // Reiniciar los datos base si el usuario quiere iniciar en blanco
        useCVStore.getState().setPersonalInfo({
            name: '',
            title: '',
            email: '',
            phone: '',
            summary: ''
        });
        navigate('/editor');
    };

    return (
        <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-6">
            <div className="max-w-3xl w-full text-center space-y-10 animate-fade-in-up">

                <div className="flex justify-center">
                    <div className="p-4 bg-indigo-500/10 rounded-full inline-block">
                        <FileText className="w-16 h-16 text-indigo-400" />
                    </div>
                </div>

                <div className="space-y-4">
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                        Transfórmalo en un <br />
                        <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            CV Impecable
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-neutral-400 max-w-xl mx-auto font-medium">
                        Pega el enlace de tu perfil de LinkedIn y nosotros extraemos tu experiencia y habilidades al instante.
                    </p>
                </div>

                <form onSubmit={handleGenerate} className="max-w-2xl mx-auto w-full space-y-4 pt-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Linkedin className={`w-6 h-6 ${linkedinUrl ? 'text-[#0A66C2]' : 'text-neutral-500'} transition-colors`} />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-14 pr-4 py-4 md:py-5 border-2 border-neutral-800 rounded-2xl leading-5 bg-neutral-800/50 text-white placeholder-neutral-500 focus:outline-none focus:ring-0 focus:border-indigo-500 transition-all text-lg shadow-xl shadow-black/20"
                            placeholder="https://www.linkedin.com/in/tu-perfil"
                            value={linkedinUrl}
                            onChange={(e) => {
                                setLinkedinUrl(e.target.value);
                                if (error) setError(null);
                            }}
                            disabled={isLoading}
                        />
                    </div>

                    {error && (
                        <div className="animate-fade-in bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm font-medium text-left">
                            {error}
                        </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 transition-all rounded-xl font-medium text-lg inline-flex items-center justify-center gap-3 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-1 disabled:hover:translate-y-0 disabled:shadow-none"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                    Extrayendo Datos...
                                </>
                            ) : (
                                <>
                                    Generar CV Mágico
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={handleStartEmpty}
                            disabled={isLoading}
                            className="text-neutral-400 hover:text-white transition-colors underline-offset-4 hover:underline text-sm font-medium px-4 py-2"
                        >
                            Comenzar en blanco
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}
