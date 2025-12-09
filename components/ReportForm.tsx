import React, { useState, useEffect } from 'react';
import { CATEGORIES, ALPHABET, AGES, STATES, COUNTRY_CODES } from '../constants';
import { Report, ReportType, GeoLocation } from '../types';
import { generateId, saveReport } from '../services/storageService';
import { MapPin, Save, AlertCircle } from 'lucide-react';

interface Props {
  onSuccess: () => void;
  initialLocation: GeoLocation | null;
}

export const ReportForm: React.FC<Props> = ({ onSuccess, initialLocation }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [type, setType] = useState<ReportType>('FOUND'); // Default to "Estou perto"
  
  // Form Fields
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [initial, setInitial] = useState(ALPHABET[0]);
  const [age, setAge] = useState(AGES[0]);
  const [clothingType, setClothingType] = useState('');
  const [clothingColor, setClothingColor] = useState('');
  const [reference, setReference] = useState('');
  const [state, setState] = useState('SP'); // Default
  const [city, setCity] = useState('');
  const [locationDetail, setLocationDetail] = useState('');
  
  // Security
  const [contactName, setContactName] = useState('');
  const [countryCode, setCountryCode] = useState('55');
  const [areaCode, setAreaCode] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmPhone, setConfirmPhone] = useState('');
  const [location, setLocation] = useState<GeoLocation | null>(initialLocation);
  
  // UI State
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState('');

  const handleGeolocation = () => {
    setIsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setIsLocating(false);
        },
        (err) => {
          console.error(err);
          setError("Erro ao obter localização. Verifique as permissões.");
          setIsLocating(false);
        }
      );
    } else {
      setError("Geolocalização não suportada neste navegador.");
      setIsLocating(false);
    }
  };

  useEffect(() => {
    // If "Encontrei quem..." is selected, we might want to handle it differently, 
    // but the prompt says just report it.
  }, [category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (phone !== confirmPhone) {
      setError("Os números de celular não conferem.");
      return;
    }
    if (phone.length < 8 || phone.length > 9) {
      setError("Número de celular inválido.");
      return;
    }
    if (!areaCode) {
      setError("Código de área é obrigatório.");
      return;
    }
    if (!location) {
      setError("Por favor, marque sua localização GPS.");
      return;
    }

    const report: Report = {
      id: generateId(),
      type,
      category,
      initial,
      age,
      clothingColor,
      clothingType,
      referencePoint: reference,
      state,
      city,
      locationDetail,
      location,
      timestamp: Date.now(),
      contactName,
      countryCode,
      areaCode,
      phoneNumber: phone,
    };

    saveReport(report);
    onSuccess();
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-blue-600">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        {step === 1 ? 'Selecione a Situação' : 'Detalhes do Cadastro'}
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded flex items-center">
          <AlertCircle size={20} className="mr-2" />
          {error}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <label className="block font-semibold mb-2">Qual a sua situação?</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              type="button"
              onClick={() => { setType('FOUND'); setStep(2); }}
              className="p-4 bg-found-green text-white font-bold rounded-lg hover:bg-green-600 transition shadow-md"
            >
              ESTOU PERTO/COM ALGO OU ALGUÉM PERDIDO
            </button>
            <button 
              type="button"
              onClick={() => { setType('LOST'); setStep(2); }}
              className="p-4 bg-lost-orange text-white font-bold rounded-lg hover:bg-orange-600 transition shadow-md"
            >
              ESTOU PROCURANDO ALGO OU ALGUÉM
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Situation Info */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <label className="block text-sm font-bold text-gray-700 mb-1">O QUE ACONTECEU?</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {category !== "ENCONTREI QUEM OU O QUE PROCURAVA" && (
            <>
              {/* Personal Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium">Inicial do Nome</label>
                  <select value={initial} onChange={e => setInitial(e.target.value)} className="w-full p-2 border rounded">
                    {ALPHABET.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium">Idade Aproximada</label>
                  <select value={age} onChange={e => setAge(e.target.value)} className="w-full p-2 border rounded">
                    {AGES.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">Vestimenta / Características (Máx 30 carac.)</label>
                <div className="grid grid-cols-2 gap-2">
                   <input 
                    type="text" 
                    placeholder="Ex: Camiseta Azul" 
                    maxLength={30}
                    value={clothingType}
                    onChange={e => setClothingType(e.target.value)}
                    className="w-full p-2 border rounded"
                    required
                  />
                   <input 
                    type="text" 
                    placeholder="Cor Predominante" 
                    maxLength={30}
                    value={clothingColor}
                    onChange={e => setClothingColor(e.target.value)}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
              </div>

              {/* Location Details */}
              <div className="border-t pt-4">
                <h3 className="font-bold text-gray-700 mb-2">Localização</h3>
                <div className="grid grid-cols-2 gap-4 mb-2">
                   <div>
                      <label className="text-xs text-gray-500">Estado</label>
                      <select value={state} onChange={e => setState(e.target.value)} className="w-full p-2 border rounded">
                        {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                   </div>
                   <div>
                      <label className="text-xs text-gray-500">Cidade</label>
                      <input 
                        type="text" 
                        value={city} 
                        onChange={e => setCity(e.target.value)} 
                        className="w-full p-2 border rounded" 
                        placeholder="Nome da Cidade"
                        required
                      />
                   </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                   <input 
                      type="text" 
                      maxLength={30}
                      placeholder="Bairro ou Praia (Máx 30)" 
                      value={locationDetail}
                      onChange={e => setLocationDetail(e.target.value)}
                      className="w-full p-2 border rounded"
                      required
                   />
                   <input 
                      type="text" 
                      maxLength={30}
                      placeholder="Ponto de Referência (Máx 30)" 
                      value={reference}
                      onChange={e => setReference(e.target.value)}
                      className="w-full p-2 border rounded"
                      required
                   />
                </div>

                <div className="flex items-center gap-4">
                  <button 
                    type="button"
                    onClick={handleGeolocation}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition"
                  >
                    <MapPin size={20} />
                    {isLocating ? 'Obtendo GPS...' : 'Marcar Localização Atual'}
                  </button>
                  {location && <span className="text-green-600 text-sm font-bold">Localização salva!</span>}
                </div>
              </div>

              {/* Security & Contact */}
              <div className="border-t pt-4 bg-yellow-50 p-4 rounded mt-4">
                <h3 className="font-bold text-gray-800 mb-2">Segurança (Código de Verificação)</h3>
                <p className="text-xs text-gray-500 mb-3">Estes dados não serão exibidos publicamente. Serão usados para verificação no momento do encontro.</p>
                
                <div className="space-y-3">
                  <input 
                    type="text" 
                    placeholder="Seu Nome (Máx 30)" 
                    maxLength={30} 
                    value={contactName}
                    onChange={e => setContactName(e.target.value)}
                    className="w-full p-2 border rounded"
                    required
                  />

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                    <select 
                      value={countryCode} 
                      onChange={e => setCountryCode(e.target.value)}
                      className="p-2 border rounded md:col-span-1"
                    >
                      {COUNTRY_CODES.map(c => <option key={c.code} value={c.code}>{c.name} (+{c.code})</option>)}
                    </select>
                    
                    {countryCode === '55' && (
                       <select 
                         value={areaCode} 
                         onChange={e => setAreaCode(e.target.value)}
                         className="p-2 border rounded md:col-span-1"
                         required
                       >
                         <option value="">DDD</option>
                         {Array.from({length: 90}, (_, i) => i + 10).map(ddd => (
                           <option key={ddd} value={ddd}>{ddd}</option>
                         ))}
                       </select>
                    )}
                    
                    <input 
                      type="tel" 
                      placeholder="Celular (9 dígitos)"
                      maxLength={9}
                      value={phone}
                      onChange={e => setPhone(e.target.value.replace(/\D/g,''))}
                      className="p-2 border rounded md:col-span-1"
                      required
                    />
                    
                    <input 
                      type="tel" 
                      placeholder="Confirme o Celular"
                      maxLength={9}
                      value={confirmPhone}
                      onChange={e => setConfirmPhone(e.target.value.replace(/\D/g,''))}
                      className="p-2 border rounded md:col-span-1"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                 <button 
                  type="button" 
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3 bg-gray-300 text-gray-700 font-bold rounded hover:bg-gray-400"
                >
                  Voltar
                </button>
                <button 
                  type="submit" 
                  disabled={isLocating}
                  className="w-2/3 py-3 bg-green-600 text-white font-bold rounded hover:bg-green-700 flex justify-center items-center gap-2 shadow-lg"
                >
                  <Save size={20} />
                  CADASTRAR E SALVAR
                </button>
              </div>
            </>
          )}

          {category === "ENCONTREI QUEM OU O QUE PROCURAVA" && (
            <div className="text-center pt-4">
               <p className="mb-4">Que ótima notícia! Por favor, finalize o processo para removermos o alerta.</p>
               <button 
                  type="submit" 
                  className="w-full py-3 bg-green-600 text-white font-bold rounded hover:bg-green-700 shadow-lg"
                >
                  REGISTRAR ENCONTRO
                </button>
            </div>
          )}
        </form>
      )}
    </div>
  );
};