import { Component, Suspense, lazy, useEffect, useState } from 'react';

const LazyOrganicScene3D = lazy(() => import('./OrganicScene3D'));

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

/**
 * Wrapper global do canvas 3D ambiental sincronizado ao scroll (GATE-3):
 * - Carrega sob demanda via React.lazy + Suspense apenas em desktop (>= 1024px)
 * - Respeita prefers-reduced-motion, saveData e hardware limitado
 * - Não renderiza nada em mobile para manter 60 FPS e foco limpo no conteúdo
 */
export function OrganicScene3DWrapper() {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mediaDesktop = window.matchMedia('(min-width: 1024px)');
    const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        return Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
        );
      } catch {
        return false;
      }
    };

    const evaluate = () => {
      const saveData = Boolean(navigator.connection?.saveData);
      const lowPowerDevice =
        typeof navigator !== 'undefined' &&
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 2;

      setEnable3D(
        mediaDesktop.matches &&
          !mediaMotion.matches &&
          !saveData &&
          !lowPowerDevice &&
          checkWebGL()
      );
    };

    evaluate();
    mediaDesktop.addEventListener('change', evaluate);
    mediaMotion.addEventListener('change', evaluate);

    return () => {
      mediaDesktop.removeEventListener('change', evaluate);
      mediaMotion.removeEventListener('change', evaluate);
    };
  }, []);

  if (!enable3D) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <CanvasErrorBoundary>
        <Suspense fallback={null}>
          <LazyOrganicScene3D />
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}
