import React from 'react';
import { SAFETY_PROTOCOLS, USEFUL_PHONES } from '../constants';
import { ShieldAlert, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const SafetyModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-black border-2 border-white text-white w-full max-w-2xl rounded-lg shadow-2xl my-8">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white text-black rounded-full hover:bg-gray-200 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-6 md:p-8">
          <div className="flex flex-col items-center mb-6 text-center">
            <ShieldAlert size={48} className="text-red-500 mb-4" />
            <h2 className="text-2xl font-bold uppercase text-red-500">
              Instruções Urgentes e Importantes
            </h2>
            <p className="text-sm text-gray-400 mt-2">PARA A SEGURANÇA DE TODOS</p>
          </div>

          <div className="bg-gray-900 p-4 rounded-lg mb-6 border border-gray-700">
             <h3 className="font-bold text-center text-yellow-400 mb-4 text-lg">
                NÃO ENTREGUE/DEVOLVA ALGO OU ALGUÉM SEM LER OS PROTOCOLOS DE SEGURANÇA
             </h3>
             <ul className="space-y-3 text-sm md:text-base text-gray-200 list-disc pl-5">
               {SAFETY_PROTOCOLS.map((protocol, index) => (
                 <li key={index} className="leading-relaxed">{protocol}</li>
               ))}
             </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center text-sm font-bold bg-gray-800 p-4 rounded">
            {USEFUL_PHONES.map((phone) => (
              <div key={phone.number} className="flex flex-col">
                <span className="text-gray-400">{phone.name}</span>
                <span className="text-xl text-white">{phone.number}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={onClose}
              className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition active:scale-95"
            >
              LI E CONCORDO COM OS PROTOCOLOS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};