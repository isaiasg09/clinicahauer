import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Heart, Sparkle } from '@phosphor-icons/react';

const HAPPY_LINES = [
  'Oba! Pronto para o passeio e vacinas em dia.',
  'Adoro o atendimento calmo da Veterinária Hauer!',
  'Banho cheiroso, petiscos e carinho garantido.',
];

/**
 * Mascote 2.5D animado interativo inspirado nos cães e no traço contornado da clínica.
 * - Inclina a cabeça acompanhando o ponteiro (homenagem ao post real "Por que o seu cachorro vira a cabeça?").
 * - Pisca, respira suavemente e abana o rabo.
 * - Reage ao carinho (hover/clique) erguendo as orelhas e soltando coraçõezinhos contornados.
 */
export function AnimatedPetCompanion25D({ className = '' }) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [petCount, setPetCount] = useState(0);
  const [isHappy, setIsHappy] = useState(false);

  const rawTilt = useMotionValue(0);
  const rawShiftX = useMotionValue(0);
  const headTilt = useSpring(rawTilt, { stiffness: 160, damping: 18, mass: 0.4 });
  const eyeShiftX = useSpring(rawShiftX, { stiffness: 180, damping: 20, mass: 0.3 });

  const handlePointerMove = (event) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    rawTilt.set(relX * 14);
    rawShiftX.set(relX * 3.5);
  };

  const handlePointerLeave = () => {
    rawTilt.set(0);
    rawShiftX.set(0);
    setIsHappy(false);
  };

  const triggerPet = () => {
    setPetCount((prev) => prev + 1);
    setIsHappy(true);
  };

  const activeMessage =
    petCount === 0
      ? 'Passe o mouse ou clique para fazer carinho'
      : HAPPY_LINES[(petCount - 1) % HAPPY_LINES.length];

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHappy(true)}
      onPointerLeave={handlePointerLeave}
      onClick={triggerPet}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerPet();
        }
      }}
      aria-label="Cachorrinho animado da Clínica Veterinária Hauer. Clique para interagir e fazer carinho."
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.98 }}
      className={`group relative cursor-pointer select-none rounded-[1.65rem] bg-surface p-1.5 ring-1 ring-accent-deep/10 ${className}`}
    >
      <div className="relative flex items-center gap-4 overflow-hidden rounded-[calc(1.65rem-0.375rem)] bg-surface-card px-4 py-3 sm:px-5">
        {/* Palco 2.5D em camadas SVG */}
        <div className="relative h-20 w-24 shrink-0">
          {/* Coraçõezinhos que sobem quando recebe carinho */}
          <AnimatePresence>
            {isHappy && !prefersReduced && (
              <motion.div
                key={`hearts-${petCount}`}
                initial={{ opacity: 0, y: 8, scale: 0.7 }}
                animate={{ opacity: [0, 1, 0], y: -22, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 right-2 z-20 flex items-center gap-1 text-accent"
              >
                <Heart weight="fill" className="h-3.5 w-3.5" />
                <Heart weight="regular" className="h-2.5 w-2.5 text-accent-2" />
              </motion.div>
            )}
          </AnimatePresence>

          <svg viewBox="0 0 140 120" fill="none" className="h-full w-full overflow-visible">
            {/* Sombra suave no chão */}
            <ellipse cx="72" cy="108" rx="34" ry="5.5" fill="#134720" fillOpacity="0.1" />

            {/* Rabo abanando (camada de fundo 2.5D) */}
            <motion.path
              d="M95 88 C111 82, 118 68, 114 58"
              stroke="#1B241E"
              strokeWidth="4.2"
              strokeLinecap="round"
              style={{ originX: '95px', originY: '88px' }}
              animate={
                prefersReduced
                  ? undefined
                  : { rotate: isHappy ? [-14, 24, -14] : [-7, 11, -7] }
              }
              transition={{
                duration: isHappy ? 0.32 : 0.85,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Corpinho com respiração suave */}
            <motion.g
              animate={prefersReduced ? undefined : { scaleY: [1, 1.022, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '70px', originY: '104px' }}
            >
              {/* Torso caramelo claro em traço orgânico */}
              <path
                d="M46 104 C44 82, 53 69, 70 69 C87 69, 97 82, 95 104 Z"
                fill="#F7E8D0"
                stroke="#1B241E"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Manchinha creme no peito */}
              <ellipse cx="70" cy="89" rx="11" ry="12" fill="#FFFDF9" />
              {/* Bandana verde grama da clínica + medalhinha turquesa da logo */}
              <path
                d="M52 74 Q70 84 88 74 L70 90 Z"
                fill="#27993C"
                stroke="#134720"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="70" cy="88" r="4" fill="#2F92A4" stroke="#FFFFFF" strokeWidth="1.3" />
            </motion.g>

            {/* Cabeça 2.5D que inclina seguindo o cursor */}
            <motion.g
              style={{
                rotate: headTilt,
                originX: '70px',
                originY: '68px',
              }}
              animate={isHappy && !prefersReduced ? { y: -2 } : { y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              {/* Orelha esquerda */}
              <motion.path
                d="M43 41 C31 46, 28 65, 37 70 C44 72, 49 60, 48 48 Z"
                fill="#C88A52"
                stroke="#1B241E"
                strokeWidth="2.3"
                strokeLinejoin="round"
                style={{ originX: '45px', originY: '43px' }}
                animate={
                  prefersReduced ? undefined : { rotate: isHappy ? 12 : 0 }
                }
                transition={{ type: 'spring', stiffness: 280, damping: 16 }}
              />
              {/* Orelha direita */}
              <motion.path
                d="M97 41 C109 46, 112 65, 103 70 C96 72, 91 60, 92 48 Z"
                fill="#C88A52"
                stroke="#1B241E"
                strokeWidth="2.3"
                strokeLinejoin="round"
                style={{ originX: '95px', originY: '43px' }}
                animate={
                  prefersReduced ? undefined : { rotate: isHappy ? -12 : 0 }
                }
                transition={{ type: 'spring', stiffness: 280, damping: 16 }}
              />

              {/* Cabeça */}
              <ellipse
                cx="70"
                cy="49"
                rx="27"
                ry="23.5"
                fill="#FFF8EC"
                stroke="#1B241E"
                strokeWidth="2.4"
              />
              {/* Mancha caramelo em volta do olho esquerdo */}
              <ellipse cx="58" cy="45" rx="9" ry="8.5" fill="#DFAA72" fillOpacity="0.65" />

              {/* Olhos com piscar orgânico e leve deslocamento 2.5D */}
              <motion.g style={{ x: eyeShiftX }}>
                <motion.ellipse
                  cx="59"
                  cy="45"
                  rx="2.9"
                  ry="3.4"
                  fill="#1B241E"
                  animate={prefersReduced ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    times: [0, 0.88, 0.92, 0.96, 1],
                  }}
                />
                <circle cx="58" cy="43.8" r="1" fill="#FFFFFF" />

                <motion.ellipse
                  cx="81"
                  cy="45"
                  rx="2.9"
                  ry="3.4"
                  fill="#1B241E"
                  animate={prefersReduced ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    times: [0, 0.88, 0.92, 0.96, 1],
                  }}
                />
                <circle cx="80" cy="43.8" r="1" fill="#FFFFFF" />

                {/* Focinho e sorriso */}
                <ellipse cx="70" cy="54" rx="4.5" ry="3.2" fill="#1B241E" />
                <path
                  d="M64 60 Q70 65 76 60"
                  stroke="#1B241E"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {isHappy && (
                  <path
                    d="M67 62.5 Q70 69 73 62.5 Z"
                    fill="#E5897D"
                    stroke="#1B241E"
                    strokeWidth="1.2"
                  />
                )}
              </motion.g>
            </motion.g>
          </svg>
        </div>

        {/* Texto interativo curto ao lado */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent-deep">
            <Sparkle weight="fill" className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Companheiro Hauer</span>
          </div>
          <p className="mt-1 text-xs leading-snug font-bold text-text sm:text-sm">
            {activeMessage}
          </p>
          {petCount > 0 && (
            <span className="mt-1 inline-block text-[11px] text-accent-2 font-bold">
              Carinhos dados: {petCount}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
