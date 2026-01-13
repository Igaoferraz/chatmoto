
import React, { useState, useEffect, useRef } from 'react';
import { FlowStep, Message, UserData } from './types';
import { generateId, formatPhone, formatCurrency } from './utils';
import BotBubble from './components/BotBubble';
import UserBubble from './components/UserBubble';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState<FlowStep>(FlowStep.NAME);
  const [isTyping, setIsTyping] = useState(false);
  const [showInteraction, setShowInteraction] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [userData, setUserData] = useState<UserData>({
    name: '',
    whatsapp: '',
    bikeModel: '',
    acquisitionType: '',
    paymentMethod: '',
    entryValue: '',
    creditStatus: '',
  });

  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Initial welcome message
    sendBotMessage('Olá! Sou o assistente da MOTO G. Qual o seu nome completo?');
  }, []);

  const sendBotMessage = (text: string) => {
    setIsTyping(true);
    setShowInteraction(false);
    
    // Calculate typing delay based on text length (min 1s, max 2.5s)
    const typingDuration = Math.min(Math.max(text.length * 20, 1000), 2500);
    
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: generateId(),
        text,
        sender: 'bot',
        timestamp: new Date()
      }]);
      
      // Only show the next interaction after the message is "delivered"
      setTimeout(() => {
        setShowInteraction(true);
      }, 300);
    }, typingDuration);
  };

  const handleUserResponse = (response: string, displayResponse?: string) => {
    // 1. Hide interaction immediately
    setShowInteraction(false);
    
    // 2. Show user message
    setMessages(prev => [...prev, {
      id: generateId(),
      text: displayResponse || response,
      sender: 'user',
      timestamp: new Date()
    }]);

    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
    setInputValue('');
    
    // 3. Natural pause before bot starts typing
    setTimeout(() => {
      processFlow(nextStep, response);
    }, 700);
  };

  const processFlow = (step: FlowStep, lastResponse: string) => {
    switch (step) {
      case FlowStep.WHATSAPP:
        setUserData(prev => ({ ...prev, name: lastResponse }));
        sendBotMessage(`Prazer, ${lastResponse.split(' ')[0]}! Qual o seu WhatsApp com DDD?`);
        break;
      case FlowStep.BIKE_MODEL:
        setUserData(prev => ({ ...prev, whatsapp: lastResponse }));
        sendBotMessage('Qual moto você procura hoje?');
        break;
      case FlowStep.ACQUISITION_TYPE:
        setUserData(prev => ({ ...prev, bikeModel: lastResponse }));
        sendBotMessage('Como você prefere adquirir sua moto?');
        break;
      case FlowStep.PAYMENT_METHOD:
        setUserData(prev => ({ ...prev, acquisitionType: lastResponse }));
        sendBotMessage('Como você quer fazer o pagamento?');
        break;
      case FlowStep.ENTRY_VALUE:
        setUserData(prev => ({ ...prev, paymentMethod: lastResponse }));
        sendBotMessage('Qual o valor de entrada que você tem disponível?');
        break;
      case FlowStep.CREDIT_STATUS:
        setUserData(prev => ({ ...prev, entryValue: lastResponse }));
        sendBotMessage('Você possui nome limpo?');
        break;
      case FlowStep.FINAL:
        setUserData(prev => ({ ...prev, creditStatus: lastResponse }));
        sendBotMessage('Perfeito! Estamos processando sua simulação. Em instantes um consultor da MOTO G entrará em contato.');
        break;
      default:
        break;
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const needsButtons = [FlowStep.ACQUISITION_TYPE, FlowStep.PAYMENT_METHOD, FlowStep.CREDIT_STATUS].includes(currentStep);
    if (!inputValue.trim() && !needsButtons) return;

    if (currentStep === FlowStep.WHATSAPP) {
      const cleanPhone = inputValue.replace(/[^\d]/g, '');
      if (cleanPhone.length < 10) return;
    }

    handleUserResponse(inputValue);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (currentStep === FlowStep.WHATSAPP) {
      val = formatPhone(val);
    } else if (currentStep === FlowStep.ENTRY_VALUE) {
      val = formatCurrency(val);
    }
    setInputValue(val);
  };

  const progress = (currentStep / 7) * 100;

  return (
    <div className="flex flex-col h-screen bg-[#F3F4F6] overflow-hidden text-slate-900">
      {/* Branded White Header */}
      <header className="flex-none z-50 bg-white shadow-sm flex items-center justify-center h-16 border-b border-gray-200">
        <div className="flex items-baseline">
           <span className="text-2xl font-black text-slate-800 tracking-tighter">MOTO</span>
           <span className="bg-[#E12026] text-white px-2 py-0.5 ml-0.5 rounded-sm font-black text-2xl transform rotate-1">G</span>
        </div>
      </header>

      {/* Progress Bar Fixed beneath header */}
      <div className="flex-none h-1 bg-gray-200 z-50">
        <div 
          className="h-full bg-[#E12026] transition-all duration-700 ease-in-out shadow-[0_0_8px_rgba(225,32,38,0.5)]"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Main Container */}
      <main className="flex-1 flex flex-col max-w-2xl mx-auto w-full overflow-hidden relative">
        
        {/* Chat Area - Scrollable */}
        <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pt-6 pb-4 space-y-4">
          {messages.map((msg) => (
            msg.sender === 'bot' ? (
              <BotBubble key={msg.id} text={msg.text} />
            ) : (
              <UserBubble key={msg.id} text={msg.text} />
            )
          ))}
          {isTyping && <BotBubble key="typing" text="" isTyping={true} />}
          <div ref={chatEndRef} />
        </div>

        {/* Interaction Area - Synchronized visibility */}
        <div className={`flex-none px-4 py-6 transition-all duration-500 ease-out ${showInteraction ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
          <div className="bg-white rounded-2xl shadow-xl p-4 border border-gray-200">
            {currentStep === FlowStep.ACQUISITION_TYPE ? (
              <div className="grid grid-cols-1 gap-2">
                {['Financiamento Bancário', 'Financiamento Direto', 'Consórcio'].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleUserResponse(option)}
                    className="w-full py-3 px-4 bg-[#2D2D2D] hover:bg-[#E12026] text-white font-bold rounded-xl transition-all active:scale-[0.98] text-sm md:text-base text-left flex justify-between items-center group"
                  >
                    {option}
                    <svg className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                  </button>
                ))}
              </div>
            ) : currentStep === FlowStep.PAYMENT_METHOD ? (
              <div className="grid grid-cols-1 gap-2">
                {['Moto na troca', 'Financiamento', 'Dinheiro à vista'].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleUserResponse(option)}
                    className="w-full py-3 px-4 bg-[#2D2D2D] hover:bg-[#E12026] text-white font-bold rounded-xl transition-all active:scale-[0.98] text-sm md:text-base text-left flex justify-between items-center group"
                  >
                    {option}
                    <svg className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                  </button>
                ))}
              </div>
            ) : currentStep === FlowStep.CREDIT_STATUS ? (
              <div className="grid grid-cols-3 gap-2">
                {['Sim', 'Não', 'Não sei'].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleUserResponse(option)}
                    className="flex-1 py-4 px-2 bg-[#2D2D2D] hover:bg-[#E12026] text-white font-bold rounded-xl transition-all active:scale-95 text-sm md:text-base shadow-sm"
                  >
                    {option}
                  </button>
                ))}
              </div>
            ) : currentStep === FlowStep.FINAL ? (
              <div className="text-center py-6 px-2 animate-in fade-in zoom-in duration-500">
                <p className="text-[#E12026] font-black text-xl md:text-2xl mb-4 leading-tight">
                  Tudo pronto! Em breve um consultor entrará em contato.
                </p>
                <a 
                   href="https://motogmt.com.br/busca/"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="inline-block w-full md:w-auto px-10 py-4 bg-[#E12026] text-white rounded-xl font-bold hover:bg-[#c01b21] transition-all shadow-lg active:scale-95 text-center"
                >
                  ACESSE NOSSO ESTOQUE
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  ref={inputRef}
                  type={currentStep === FlowStep.WHATSAPP ? 'tel' : 'text'}
                  value={inputValue}
                  onChange={handleInputChange}
                  placeholder={
                    currentStep === FlowStep.NAME ? "Seu nome completo..." :
                    currentStep === FlowStep.WHATSAPP ? "(00) 00000-0000" :
                    currentStep === FlowStep.BIKE_MODEL ? "Qual moto você procura?" :
                    currentStep === FlowStep.ENTRY_VALUE ? "Valor em R$" :
                    "Escreva aqui..."
                  }
                  className="flex-1 bg-gray-100 border-2 border-transparent focus:border-[#E12026]/20 rounded-xl px-4 py-3 text-slate-800 placeholder:text-gray-400 focus:outline-none transition-all font-bold"
                  autoFocus
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="bg-[#E12026] hover:bg-[#c01b21] disabled:bg-gray-200 text-white p-3 rounded-xl transition-all active:scale-90 shadow-md"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Fixed Footer */}
      <footer className="flex-none bg-[#1C1C1C] py-4 border-t border-white/10">
        <div className="max-w-2xl mx-auto text-center px-4">
          <div className="flex items-center justify-center mb-1">
             <span className="text-xs font-black text-white tracking-widest uppercase">MOTO</span>
             <span className="bg-[#E12026] text-white px-1 ml-0.5 rounded-xs font-black text-xs">G</span>
          </div>
          <p className="text-[9px] text-gray-500 uppercase tracking-tighter">
            Fique tranquilo, seus dados estão protegidos pela LGPD.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
