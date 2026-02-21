import { useCVStore } from '../store/useCVStore';

// Tipado de respuesta de Fresh LinkedIn Scraper API (RapidAPI)
interface LinkedInApiExperience {
    title: string;
    description: string;
    location: string;
    date: { start: string; end: string };
    company: { name: string };
}

interface LinkedInApiEducation {
    degree: string;
    field_of_study: string;
    date: { start: string; end: string };
    school: { name: string };
}

interface LinkedInApiSkill {
    name: string;
}

interface LinkedInApiResponse {
    success: boolean;
    message: string;
    data: {
        first_name: string;
        last_name: string;
        full_name: string;
        headline: string;
        location: { city: string };
        bio?: string;
        experiences?: { data: LinkedInApiExperience[] };
        educations?: { data: LinkedInApiEducation[] };
        skills?: { data: LinkedInApiSkill[] };
    };
}

// Extrae el 'username' de una URL de LinkedIn (linkedin.com/in/username)
const extractUsername = (url: string): string | null => {
    const match = url.match(/linkedin\.com\/in\/([\w-]+)/i);
    return match ? match[1] : null;
};

export const fetchLinkedInProfile = async (url: string) => {
    const linkedInRegex = /^(http(s)?:\/\/)?([\w]+\.)?linkedin\.com\/(pub|in|profile)\/([-a-zA-Z0-9]+)\/*/;
    if (!linkedInRegex.test(url)) {
        throw new Error('La URL introducida no parece ser un perfil válido de LinkedIn.');
    }

    const username = extractUsername(url);
    if (!username) {
        throw new Error('No se pudo extraer el usuario de la URL proporcionada.');
    }

    const apiKey = import.meta.env.VITE_LINKEDIN_API_KEY;

    if (!apiKey) {
        // Modo Mock si no hay API Key
        console.warn("No VITE_LINKEDIN_API_KEY found. Using mock data.");
        return new Promise((resolve) => {
            setTimeout(() => {
                const store = useCVStore.getState();
                store.experience.forEach(e => store.removeExperience(e.id));
                store.education.forEach(e => store.removeEducation(e.id));

                store.setPersonalInfo({
                    name: 'Jane Doe',
                    title: 'Senior Software Engineer en TechCorp',
                    summary: 'Desarrolladora Senior con más de 10 años de experiencia diseñando y manteniendo sistemas web escalables de alta concurrencia. Especializada en React, Node.js y arquitecturas Cloud AWS.',
                    email: 'jane.imported@example.com',
                    phone: '(555) 123-4567'
                });
                store.addExperience({ position: 'Senior Software Engineer', company: 'TechCorp', startDate: 'Enero 2020', endDate: 'Presente', description: '- Liderazgo técnico del equipo de frontend.\n- Migración de monolítico a micro-frontends.' });
                store.addExperience({ position: 'Desarrollador Web Full Stack', company: 'WebSolutions Inc.', startDate: 'Marzo 2016', endDate: 'Diciembre 2019', description: '- Desarrollo de e-commerce.\n- Optimización de base de datos PostgreSQL.' });
                store.addEducation({ degree: 'Ingeniería en Ciencias de la Computación', institution: 'Universidad Tecnológica Libre', startDate: '2011', endDate: '2015' });
                store.setSkills(['React', 'TypeScript', 'Node.js', 'AWS', 'PostgreSQL', 'Docker', 'GraphQL', 'Tailwind CSS']);

                resolve(true);
            }, 2000);
        });
    }

    // Llamada real via proxy de Vite (sortea CORS)
    try {
        const params = new URLSearchParams({
            username,
            include_experiences: 'true',
            include_skills: 'true',
            include_educations: 'true',
            include_bio: 'true',
        });

        const response = await fetch(`/api/linkedin?${params.toString()}`, {
            method: 'GET',
            headers: {
                'x-rapidapi-host': import.meta.env.VITE_RAPIDAPI_HOST,
                'x-rapidapi-key': apiKey,
            }
        });

        if (!response.ok) {
            if (response.status === 401 || response.status === 403) throw new Error('API Key inválida o sin permisos.');
            if (response.status === 404) throw new Error('Perfil no encontrado. Revisa que la URL sea correcta.');
            throw new Error(`Error del servidor (${response.status}). Inténtalo de nuevo.`);
        }

        const result: LinkedInApiResponse = await response.json();

        if (!result.success || !result.data) {
            throw new Error(result.message || 'La API no devolvió datos para este perfil.');
        }

        const { data } = result;
        const store = useCVStore.getState();

        // Limpiar datos previos
        store.experience.forEach(e => store.removeExperience(e.id));
        store.education.forEach(e => store.removeEducation(e.id));

        // Mapear Información Personal
        store.setPersonalInfo({
            name: data.full_name || `${data.first_name} ${data.last_name}`.trim(),
            title: data.headline || '',
            summary: data.bio || '',
            email: '',
            phone: '',
        });

        // Mapear Experiencias
        if (data.experiences?.data) {
            data.experiences.data.forEach((exp) => {
                store.addExperience({
                    position: exp.title || '',
                    company: exp.company?.name || '',
                    startDate: exp.date?.start || '',
                    endDate: exp.date?.end || '',
                    description: exp.description || '',
                });
            });
        }

        // Mapear Educación
        if (data.educations?.data) {
            data.educations.data.forEach((edu) => {
                store.addEducation({
                    degree: [edu.degree, edu.field_of_study].filter(Boolean).join(' - '),
                    institution: edu.school?.name || '',
                    startDate: edu.date?.start || '',
                    endDate: edu.date?.end || '',
                });
            });
        }

        // Mapear Skills
        if (data.skills?.data) {
            store.setSkills(data.skills.data.map((s) => s.name).filter(Boolean));
        }

        return true;
    } catch (error: any) {
        throw new Error(error.message || 'Error desconocido al procesar el perfil.');
    }
};
