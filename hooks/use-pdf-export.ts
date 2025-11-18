import { useRef } from "react";
import { useReactToPrint } from "react-to-print";

interface UsePdfExportProps {
  documentTitle: string;
}

export const usePdfExport = ({ documentTitle }: UsePdfExportProps) => {
  const componentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: documentTitle,
  });

  return { componentRef, handlePrint };
};
