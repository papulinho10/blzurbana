import React, { useCallback, useState } from 'react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Classes do contêiner (tamanho e posição) */
  wrapperClassName?: string;
}

// Imagem com carregamento suave: mostra um brilho de "carregando" e aparece com fade quando fica pronta.
// Se der erro, tenta carregar mais uma vez.
const SmartImage: React.FC<SmartImageProps> = ({
  wrapperClassName = '',
  className = '',
  src,
  onLoad,
  onError,
  ...props
}) => {
  const [loaded, setLoaded] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // Imagens que já estavam no cache podem terminar de carregar antes do onLoad ser ligado
  const imgRef = useCallback((img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  const currentSrc = attempt > 0 && src ? `${src}${src.includes('?') ? '&' : '?'}tentativa=${attempt}` : src;

  return (
    <span className={`block overflow-hidden ${loaded ? '' : 'img-skeleton'} ${wrapperClassName}`}>
      <span className={`block h-full w-full transition-opacity duration-700 ease-out ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <img
          ref={imgRef}
          decoding="async"
          {...props}
          src={currentSrc}
          className={className}
          onLoad={(event) => {
            setLoaded(true);
            onLoad?.(event);
          }}
          onError={(event) => {
            if (attempt < 1) setAttempt((value) => value + 1);
            onError?.(event);
          }}
        />
      </span>
    </span>
  );
};

export default SmartImage;
