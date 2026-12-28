import { useEffect, type RefObject } from 'react';
import type { Paper } from '../paper';

/** Margen de seguridad de cada página impresa (--cv-page-gap en index.css). */
const PAGE_GAP_MM = 10;
/** Holgura, en mm, para redondeos entre la hoja en pantalla y la impresa. */
const TOLERANCE_MM = 2;

interface ColumnsLayout {
  /** Final de la columna lateral, en mm desde el inicio de la hoja. */
  sideBottom: number;
  /** Final de la columna principal, en mm desde el inicio de la hoja. */
  mainBottom: number;
  /** Alto del bloque más alto de la lateral que no se parte entre páginas, en mm. */
  sideBlock: number;
  pageHeight: number;
}

/** Página (desde 0) en la que cae una altura de la hoja continua de la vista previa. */
const pageAt = (y: number, pageHeight: number) =>
  Math.max(0, Math.ceil((y - (pageHeight - PAGE_GAP_MM)) / (pageHeight - 2 * PAGE_GAP_MM)));

/**
 * ¿Sigue la columna principal en alguna página en la que la lateral ya ha terminado? Ante la
 * duda, no: si la lateral acabase en la última página, el salto forzado que la cierra
 * añadiría una hoja en blanco. Por eso se cuenta el hueco que puede dejar cada salto.
 */
export const mainOutlastsSide = ({
  sideBottom,
  mainBottom,
  sideBlock,
  pageHeight,
}: ColumnsLayout) => {
  const breaks = pageAt(sideBottom + TOLERANCE_MM, pageHeight);
  const sidePage = pageAt(sideBottom + TOLERANCE_MM + breaks * sideBlock, pageHeight);
  return pageAt(mainBottom - TOLERANCE_MM, pageHeight) > sidePage;
};

/**
 * Al imprimir, marca la hoja con data-wrap-columns si la experiencia de una plantilla de dos
 * columnas puede ocupar todo el ancho en las páginas sin lateral (ver index.css).
 */
export const usePrintColumns = (sheetRef: RefObject<HTMLElement | null>, paper: Paper) => {
  useEffect(() => {
    const beforePrint = () => {
      const sheet = sheetRef.current;
      const side = sheet?.querySelector('.cv-columns > .cv-side');
      const main = sheet?.querySelector('.cv-columns > .cv-main');
      if (!sheet || !side || !main) return;

      const sheetRect = sheet.getBoundingClientRect();
      // La vista previa está reducida con zoom: se mide en proporción al ancho del papel.
      const mm = paper.widthMm / sheetRect.width;
      const unbreakable = [...side.querySelectorAll('section, .cv-entry')].filter(
        (el) => getComputedStyle(el).breakInside === 'avoid'
      );
      const heights = unbreakable.map((el) => el.getBoundingClientRect().height * mm);
      sheet.toggleAttribute(
        'data-wrap-columns',
        mainOutlastsSide({
          sideBottom: (side.getBoundingClientRect().bottom - sheetRect.top) * mm,
          mainBottom: (main.getBoundingClientRect().bottom - sheetRect.top) * mm,
          sideBlock: Math.max(0, ...heights),
          pageHeight: paper.heightMm,
        })
      );
    };
    const afterPrint = () => sheetRef.current?.removeAttribute('data-wrap-columns');

    window.addEventListener('beforeprint', beforePrint);
    window.addEventListener('afterprint', afterPrint);
    return () => {
      window.removeEventListener('beforeprint', beforePrint);
      window.removeEventListener('afterprint', afterPrint);
    };
  }, [sheetRef, paper]);
};
