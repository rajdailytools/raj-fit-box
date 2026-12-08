import { useEffect, useState } from 'react';

function buildAdSrcDoc(key: string, width: number, height: number): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: ${width}px;
        height: ${height}px;
        overflow: hidden;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${key}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/${key}"></script>
  </body>
</html>`;
}

// Isolated HTML documents per ad unit (no shared global atOptions)
const AD_UNIT_300X250_DOC = buildAdSrcDoc('143476583364626a4e7afa09e6aa9444', 300, 250);
const AD_UNIT_320X50_DOC = buildAdSrcDoc('3123f0d08e01fcbdd30ec4ecc8a193a5', 320, 50);

interface AdContainerProps {
  className?: string;
}

/**
 * Adsterra Unit 1 — 300×250 Medium Rectangle Banner
 * Isolated inside its own iframe document so atOptions never collides
 * and React re-renders never duplicate the ad script.
 */
export function AdsterraBanner300x250({ className = '' }: AdContainerProps) {
  return (
    <aside
      aria-label="Advertisement"
      className={`w-full overflow-hidden rounded-2xl border border-[#E4EDE6] bg-[#F3FAF5]/50 px-3 py-4 dark:border-[#22352A] dark:bg-[#0E1712] ${className}`}
    >
      <p className="mb-2.5 text-center text-[11px] font-medium tracking-wide text-[#68776D] dark:text-[#8CA396]">
        Advertisement
      </p>
      <div className="mx-auto flex h-[250px] w-full max-w-[300px] items-center justify-center overflow-hidden">
        <iframe
          title="Advertisement 300x250"
          srcDoc={AD_UNIT_300X250_DOC}
          width={300}
          height={250}
          loading="lazy"
          scrolling="no"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms"
          className="block h-[250px] w-[300px] max-w-full border-0 bg-transparent"
        />
      </div>
    </aside>
  );
}

/**
 * Adsterra Unit 2 — 320×50 Mobile Banner
 * Only mounts and loads on mobile viewports (<= 767px) to prevent
 * unnecessary script loads on desktop and avoid horizontal overflow.
 */
export function AdsterraMobileBanner320x50({ className = '' }: AdContainerProps) {
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(max-width: 767px)');
    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobileViewport(event.matches);
    };
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  if (!isMobileViewport) {
    return null;
  }

  return (
    <aside
      aria-label="Mobile Advertisement"
      className={`w-full max-w-full overflow-hidden rounded-2xl border border-[#E4EDE6] bg-[#F3FAF5]/50 px-2 py-3 dark:border-[#22352A] dark:bg-[#0E1712] md:hidden ${className}`}
    >
      <p className="mb-2 text-center text-[11px] font-medium tracking-wide text-[#68776D] dark:text-[#8CA396]">
        Advertisement
      </p>
      <div className="mx-auto flex h-[50px] w-full max-w-[320px] items-center justify-center overflow-hidden">
        <iframe
          title="Advertisement 320x50"
          srcDoc={AD_UNIT_320X50_DOC}
          width={320}
          height={50}
          loading="lazy"
          scrolling="no"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms"
          className="block h-[50px] w-full max-w-[320px] border-0 bg-transparent"
        />
      </div>
    </aside>
  );
}
