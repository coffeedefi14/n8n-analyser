import React from "react";

interface PrintablePresentationProps {
  slides: any[];
  renderSlide: (slide: any) => React.ReactNode;
}

const PrintablePresentation = React.forwardRef<
  HTMLDivElement,
  PrintablePresentationProps
>(({ slides, renderSlide }, ref) => {
  return (
    <div ref={ref} className="printable-presentation">
      <style>
        {`
          @media print {
            @page {
              size: landscape;
              margin: 0;
            }
            .printable-presentation .slide-page {
              page-break-after: always;
              height: 100vh;
              width: 100vw;
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: center;
              transform: scale(0.9);
              transform-origin: center center;
              box-sizing: border-box;
              padding: 10px;
            }
          }
          .printable-presentation {
            display: none;
          }
          @media print {
            .printable-presentation {
              display: block;
            }
          }
        `}
      </style>
      {slides.map((slide, index) => (
        <div key={index} className="slide-page">
          {renderSlide(slide)}
        </div>
      ))}
    </div>
  );
});

PrintablePresentation.displayName = "PrintablePresentation";

export default PrintablePresentation;
