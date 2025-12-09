import React, { useState, useEffect } from 'react';
import { SafetyModal } from './components/SafetyModal';
import { ReportForm } from './components/ReportForm';
import { ReportCard } from './components/ReportCard';
import { Report, SearchFilters, GeoLocation } from './types';
import { getReports } from './services/storageService';
import { AlertTriangle, Plus, Search, RefreshCw } from 'lucide-react';
import { ALPHABET, AGES } from './constants';

const App: React.FC = () => {
  const [isSafetyModalOpen, setIsSafetyModalOpen] = useState(true);
  const [view, setView] = useState<'LIST' | 'CREATE'>('LIST');
  const [reports, setReports] = useState<Report[]>([]);
  const [currentLocation, setCurrentLocation] = useState<GeoLocation | null>(null);
  
  // Search Filters
  const [searchInitial, setSearchInitial] = useState('');
  const [searchAge, setSearchAge] = useState('');
  const [searchClothing, setSearchClothing] = useState('');

  // Initial Load
  useEffect(() => {
    refreshReports();
    // Auto-locate on start
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setCurrentLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => console.log("Auto-location failed", err)
      );
    }
  }, []);

  const refreshReports = () => {
    setReports(getReports());
  };

  const checkMatch = (report: Report): boolean => {
    if (!searchInitial && !searchAge && !searchClothing) return false;
    
    let match = false;
    if (searchInitial && report.initial === searchInitial) match = true;
    if (searchAge && report.age === searchAge) match = true;
    if (searchClothing && (
        report.clothingType?.toLowerCase().includes(searchClothing.toLowerCase()) || 
        report.clothingColor?.toLowerCase().includes(searchClothing.toLowerCase())
    )) match = true;
    
    return match;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 relative">
      <SafetyModal 
        isOpen={isSafetyModalOpen} 
        onClose={() => setIsSafetyModalOpen(false)} 
      />

      {/* Header */}
      <header className="bg-blue-900 text-white p-4 text-center shadow-lg sticky top-0 z-30">
        <h1 className="text-xl md:text-2xl font-black tracking-wider">ANJOS SEM FRONTEIRAS</h1>
        <p className="text-xs text-blue-200">ANJOS DO VERÃO - PONTO DE ENCONTRO VIRTUAL</p>
      </header>

      {/* Urgent Banner */}
      <div className="bg-black text-white p-3 text-center text-sm font-bold shadow-md">
        <p className="max-w-4xl mx-auto flex items-center justify-center gap-2">
          <AlertTriangle className="text-red-500 animate-pulse" />
          ANTES DE TUDO, VERIFIQUE A LISTA ABAIXO!
        </p>
      </div>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto p-4">
        
        {/* Navigation/Actions */}
        {view === 'LIST' && (
           <div className="mb-6 space-y-4">
             {/* Quick Search */}
             <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
               <div className="flex items-center gap-2 mb-3 text-gray-700 font-bold border-b pb-2">
                 <Search size={18} />
                 <h3>BUSCA RÁPIDA DE NOTIFICAÇÕES</h3>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                 <select 
                    value={searchInitial} 
                    onChange={e => setSearchInitial(e.target.value)}
                    className="p-2 border rounded text-sm"
                 >
                   <option value="">Inicial do Nome</option>
                   {ALPHABET.map(l => <option key={l} value={l}>{l}</option>)}
                 </select>

                 <select 
                    value={searchAge} 
                    onChange={e => setSearchAge(e.target.value)}
                    className="p-2 border rounded text-sm"
                 >
                   <option value="">Idade</option>
                   {AGES.map(a => <option key={a} value={a}>{a}</option>)}
                 </select>

                 <input 
                   type="text" 
                   placeholder="Cor/Tipo Vestimenta" 
                   value={searchClothing}
                   onChange={e => setSearchClothing(e.target.value)}
                   className="p-2 border rounded text-sm"
                 />
               </div>
               {(searchInitial || searchAge || searchClothing) && (
                 <p className="text-xs text-yellow-600 mt-2 font-semibold text-center">
                    * Correspondências destacadas em amarelo
                 </p>
               )}
             </div>

             <div className="flex justify-between items-center">
               <h2 className="text-xl font-bold text-gray-800">Casos Recentes</h2>
               <button 
                onClick={refreshReports}
                className="p-2 text-gray-500 hover:text-blue-600 transition"
                title="Atualizar lista"
               >
                 <RefreshCw size={20} />
               </button>
             </div>

             {reports.length === 0 ? (
               <div className="text-center py-12 text-gray-400 bg-white rounded-lg border border-dashed border-gray-300">
                 <p>Nenhum registro recente.</p>
               </div>
             ) : (
               <div className="space-y-4">
                 {reports.map(report => (
                   <ReportCard 
                      key={report.id} 
                      report={report} 
                      isMatch={checkMatch(report)} 
                   />
                 ))}
               </div>
             )}
           </div>
        )}

        {view === 'CREATE' && (
          <ReportForm 
            initialLocation={currentLocation}
            onSuccess={() => {
              setView('LIST');
              refreshReports();
              window.scrollTo(0,0);
            }} 
          />
        )}
      </main>

      {/* Sticky Action Button */}
      {view === 'LIST' && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setView('CREATE')}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-4 rounded-full shadow-2xl transition transform hover:scale-105 font-bold border-2 border-white"
          >
            <Plus size={24} />
            NOVO CADASTRO
          </button>
        </div>
      )}
    </div>
  );
};

export default App;