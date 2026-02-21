import { useState } from 'react';

export const usePdfDownload = (filename = 'MiCV.pdf') => {
    const [isGenerating, setIsGenerating] = useState(false);

    const download = () => {
        setIsGenerating(true);

        // Establecer el título del documento como nombre del archivo
        const originalTitle = document.title;
        document.title = filename.replace('.pdf', '');

        // Pequeño delay para que el estado de carga se renderice antes de imprimir
        setTimeout(() => {
            window.print();
            // Restaurar el título después de la impresión
            document.title = originalTitle;
            setIsGenerating(false);
        }, 150);
    };

    return { download, isGenerating };
};
