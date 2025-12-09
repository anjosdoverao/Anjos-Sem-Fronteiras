import React from 'react';
import { Report } from '../types';
import { Map, MessageCircle, Clock, User, Shirt, MapPin } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Props {
  report: Report;
  isMatch: boolean;
}

export const ReportCard: React.FC<Props> = ({ report, isMatch }) => {
  const isFound = report.type === 'FOUND';
  const bgColor = isMatch ? 'bg-yellow-50 ring-2 ring-yellow-400' : 'bg-white';
  const headerColor = isFound ? 'bg-found-green' : 'bg-lost-orange';
  const typeLabel = isFound ? 'ESTOU COM ALGO/ALGUÉM' : 'PROCURANDO';

  // Construct WhatsApp Message
  const adminPhone = "5513992055205";
  const waMessage = encodeURIComponent(
    `CÓDIGO DE SEGURANÇA ANJOS SEM FRONTEIRAS\n` +
    `Estou devolvendo algo/alguém.\n` +
    `ID Ocorrência: ${report.id}\n` +
    `Responsável no Local: ${report.contactName}\n` +
    `Celular Cadastrado (Segurança): +${report.countryCode} ${report.areaCode} ${report.phoneNumber}\n`
  );
  const waLink = `https://wa.me/${adminPhone}?text=${waMessage}`;

  const mapsLink = report.location 
    ? `https://www.google.com/maps/search/?api=1&query=${report.location.lat},${report.location.lng}`
    : '#';

  const formattedDate = formatDistanceToNow(report.timestamp, { addSuffix: true, locale: ptBR });

  return (
    <div className={`rounded-lg shadow-md overflow-hidden mb-4 border border-gray-200 transition-all ${bgColor}`}>
      <div className={`${headerColor} p-3 flex justify-between items-center text-white`}>
        <span className="font-bold text-sm uppercase tracking-wide">{typeLabel}</span>
        <span className="text-xs font-mono bg-black/20 px-2 py-1 rounded">ID: {report.id}</span>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 mb-2 leading-tight">{report.category}</h3>
        
        <div className="grid grid-cols-2 gap-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2">
            <User size={16} className="text-gray-400" />
            <span>Inicial: <strong className="text-gray-800">{report.initial}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-gray-400" />
            <span>Idade: <strong className="text-gray-800">{report.age}</strong></span>
          </div>
          <div className="col-span-2 flex items-center gap-2">
            <Shirt size={16} className="text-gray-400" />
            <span>{report.clothingType} - {report.clothingColor}</span>
          </div>
        </div>

        <div className="bg-gray-100 p-3 rounded mb-4 text-sm">
           <div className="flex items-start gap-2 mb-1">
              <MapPin size={16} className="mt-1 text-gray-500 shrink-0" />
              <div>
                <p className="font-semibold">{report.city} - {report.state}</p>
                <p>{report.locationDetail}</p>
                <p className="text-xs text-gray-500 mt-1">Ref: {report.referencePoint}</p>
              </div>
           </div>
        </div>

        <div className="flex gap-2 mt-2">
          <a 
            href={mapsLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm font-bold transition"
          >
            <Map size={16} />
            Abrir Mapa
          </a>
          
          {isFound && (
            <a 
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-green-100 text-green-700 rounded hover:bg-green-200 text-sm font-bold transition"
            >
              <MessageCircle size={16} />
              Devolução
            </a>
          )}
        </div>
        
        <div className="mt-3 text-right">
           <span className="text-xs text-gray-400">Registrado {formattedDate}</span>
        </div>
      </div>
    </div>
  );
};