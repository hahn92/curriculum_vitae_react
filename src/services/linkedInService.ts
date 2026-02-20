import { useCVStore } from '../store/useCVStore';

export interface ProxycurlResponse {
    full_name: string;
    headline: string;
    summary: string;
    experiences?: any[];
    education?: any[];
    skills?: string[];
    // ... más campos
}

export const fetchLinkedInProfile = async (url: string) => {
    const linkedInRegex = /^(http(s)?:\/\/)?([\w]+\.)?linkedin\.com\/(pub|in|profile)\/([-a-zA-Z0-9]+)\/*/;
    if (!linkedInRegex.test(url)) {
        throw new Error('La URL introducida no parece ser un perfil válido de LinkedIn.');
    }

    const apiKey = import.meta.env.VITE_LINKEDIN_API_KEY;

    if (!apiKey) {
        console.warn("No VITE_LINKEDIN_API_KEY found. Using mock data.");
        return new Promise((resolve) => {
            setTimeout(() => {
                const store = useCVStore.getState();

                // Reset old data context
                store.experience.forEach(e => store.removeExperience(e.id));
                store.education.forEach(e => store.removeEducation(e.id));

                store.setPersonalInfo({
                    name: 'Jane Doe',
                    title: 'Senior Software Engineer en TechCorp',
                    summary: 'Desarrolladora Senior con más de 10 años de experiencia diseñando y manteniendo sistemas web escalables de alta concurrencia. Especializada en React, Node.js y arquitecturas Cloud AWS.',
                    email: 'jane.imported@example.com',
                    phone: '(555) 123-4567'
                });

                store.addExperience({
                    position: 'Senior Software Engineer',
                    company: 'TechCorp',
                    startDate: 'Enero 2020',
                    endDate: 'Presente',
                    description: '- Liderazgo técnico del equipo de frontend.\n- Migración de aplicación monolítica a micro-frontends reduciendo tiempos de carga en un 40%.\n- Implementación de CI/CD pipelines.'
                });

                store.addExperience({
                    position: 'Desarrollador Web Full Stack',
                    company: 'WebSolutions Inc.',
                    startDate: 'Marzo 2016',
                    endDate: 'Diciembre 2019',
                    description: '- Desarrollo de e-commerce sobre pasarela de pagos REST.\n- Optimización de base de datos PostgreSQL, mejorando queries lentas un 300%.'
                });

                store.addEducation({
                    degree: 'Ingeniería en Ciencias de la Computación',
                    institution: 'Universidad Tecnológica Libre',
                    startDate: '2011',
                    endDate: '2015'
                });

                store.setSkills(['React', 'TypeScript', 'Node.js', 'AWS', 'PostgreSQL', 'Docker', 'GraphQL', 'Tailwind CSS']);

                resolve(true);
            }, 2000);
        });
    }

    try {
        const apiEndpoint = `https://nubela.co/proxycurl/api/v2/linkedin`;
        const response = await fetch(`${apiEndpoint}?url=${encodeURIComponent(url)}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            if (response.status === 404) throw new Error('Perfil no encontrado (¿es privado?)');
            if (response.status === 401) throw new Error('API Key inválida o expirada.');
            throw new Error('Error al conectar con la API de LinkedIn.');
        }

        const data: ProxycurlResponse = await response.json();

        const store = useCVStore.getState();
        store.experience.forEach(e => store.removeExperience(e.id));
        store.education.forEach(e => store.removeEducation(e.id));

        store.setPersonalInfo({
            name: data.full_name || '',
            title: data.headline || '',
            summary: data.summary || '',
        });

        // Mapeos adicionales serían construidos aquí basados en la respuesta real de Proxycurl

        return true;
    } catch (error: any) {
        throw new Error(error.message || 'Error desconocido al procesar el perfil.');
    }
};
