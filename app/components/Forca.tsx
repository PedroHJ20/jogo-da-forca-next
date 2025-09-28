// components/Forca.tsx
interface ForcaProps {
  erros: number;
}

export default function Forca({ erros }: ForcaProps) {
  return (
    <svg height="200" width="120" className="mb-6">
      {/* Base da forca */}
      <line x1="10" y1="190" x2="100" y2="190" stroke="white" strokeWidth="4"/>
      <line x1="30" y1="190" x2="30" y2="20" stroke="white" strokeWidth="4"/>
      <line x1="30" y1="20" x2="80" y2="20" stroke="white" strokeWidth="4"/>
      <line x1="80" y1="20" x2="80" y2="40" stroke="white" strokeWidth="4"/>
      
      {/* Cabeça */}
      {erros > 0 && <circle cx="80" cy="50" r="10" stroke="white" strokeWidth="3" fill="transparent"/>}
      {/* Corpo */}
      {erros > 1 && <line x1="80" y1="60" x2="80" y2="100" stroke="white" strokeWidth="3"/>}
      {/* Braço esquerdo */}
      {erros > 2 && <line x1="80" y1="70" x2="60" y2="90" stroke="white" strokeWidth="3"/>}
      {/* Braço direito */}
      {erros > 3 && <line x1="80" y1="70" x2="100" y2="90" stroke="white" strokeWidth="3"/>}
      {/* Perna esquerda */}
      {erros > 4 && <line x1="80" y1="100" x2="60" y2="130" stroke="white" strokeWidth="3"/>}
      {/* Perna direita */}
      {erros > 5 && <line x1="80" y1="100" x2="100" y2="130" stroke="white" strokeWidth="3"/>}
    </svg>
  );
}
