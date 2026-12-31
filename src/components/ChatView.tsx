import React, { useEffect, useRef, useState } from 'react';
import {
  HeartHandshake,
  Mic,
  MicOff,
  Pencil,
  RotateCcw,
  Send,
  Square,
  Trash2,
  Volume2,
} from 'lucide-react';
import type { ChatMessage } from '../types';
import { speakSpanish, stopSpeaking } from '../utils/speech';
import { NamePersonalizationCard } from './NamePersonalizationCard';

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface ChatViewProps {
  messages: ChatMessage[];
  userName: string;
  onSaveName: (name: string) => void;
  onUpdateMessages: (updater: (prev: ChatMessage[]) => ChatMessage[]) => void;
  onResetChat: () => void;
}

export function buildWelcomeMessage(name: string): ChatMessage {
  const cleanName = name.trim();
  const text = cleanName
    ? `Hola, ${cleanName}. Este es un espacio seguro para ti. Aquí puedes hablar con total libertad sobre lo que sientes o lo que te pesa hoy, sin prisas ni juicios. ¿Cómo te encuentras en este momento?`
    : 'Hola. Este es un espacio seguro para ti. Aquí puedes compartir lo que sientes o lo que llevas en el corazón, sin prisas ni juicios. ¿Cómo te encuentras en este momento?';

  return {
    id: `welcome-${Date.now()}`,
    role: 'assistant',
    text,
    timestamp: new Date().toISOString(),
  };
}

export const ChatView: React.FC<ChatViewProps> = ({
  messages,
  userName,
  onSaveName,
  onUpdateMessages,
  onResetChat,
}) => {
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [editingName, setEditingName] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      recognitionRef.current?.stop();
    };
  }, []);

  const handleToggleSpeak = (msg: ChatMessage) => {
    if (speakingId === msg.id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }

    const started = speakSpanish(msg.text, {
      onStart: () => setSpeakingId(msg.id),
      onEnd: () => setSpeakingId(null),
      onError: () => setSpeakingId(null),
    });
    if (started) {
      setSpeakingId(msg.id);
    }
  };

  const handleToggleMic = () => {
    setVoiceNote('');
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceNote('El dictado por voz no está disponible en este navegador.');
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = 'es-ES';
      recognition.interimResults = false;
      recognition.continuous = false;

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript.trim()) {
          setInput((prev) => (prev.trim() ? `${prev.trim()} ${transcript.trim()}` : transcript.trim()));
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
        setVoiceNote('No se pudo activar el micrófono. Verifica los permisos.');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceNote('No se pudo iniciar el dictado por voz.');
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    setErrorMsg('');
    setVoiceNote('');
    stopSpeaking();
    setSpeakingId(null);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMsg];
    onUpdateMessages(() => nextMessages);
    setInput('');
    setIsSending(true);

    try {
      // Send only last 8 messages to optimize token usage
      const historyPayload = nextMessages.slice(-8).map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: historyPayload,
          userName,
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'No fue posible obtener respuesta en este momento.');
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        timestamp: new Date().toISOString(),
      };

      onUpdateMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'No pudimos conectar con el acompañante. Verifica tu conexión e intenta de nuevo.';
      setErrorMsg(msg);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100dvh-64px)] md:h-[calc(100dvh-64px)] max-w-4xl flex-col px-0 sm:px-6">
      {/* Chat Header */}
      <div className="border-b border-[#EAE6DC] bg-white px-4 py-3.5 sm:mt-4 sm:rounded-t-2xl sm:border sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3EFE4] text-[#A68A38]">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-semibold text-[#2C2B29] sm:text-xl leading-tight">
                Conversación de apoyo
              </h1>
              <p className="text-xs text-[#6E6B64]">Aquí para ti, siempre</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setEditingName((prev) => !prev)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#EAE6DC] bg-[#F8F6F0]/60 px-2.5 py-1.5 text-xs font-medium text-[#6E6B64] transition-colors hover:border-[#A68A38] hover:text-[#2C2B29] cursor-pointer"
              title="Editar nombre con el que te saluda la IA"
            >
              <Pencil className="h-3.5 w-3.5 text-[#A68A38]" />
              <span className="max-w-[110px] truncate">
                {userName || 'Tu nombre'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setSpeakingId(null);
                onResetChat();
              }}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#EAE6DC] bg-white px-2.5 py-1.5 text-xs font-medium text-[#6E6B64] transition-colors hover:border-[#A68A38] hover:text-[#2C2B29] cursor-pointer"
              title="Iniciar nueva charla"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Nueva charla</span>
            </button>

            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setSpeakingId(null);
                onResetChat();
              }}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#EAE6DC] bg-white px-2.5 py-1.5 text-xs font-medium text-[#6E6B64] transition-colors hover:border-red-300 hover:text-red-700 cursor-pointer"
              title="Limpiar conversación"
              aria-label="Limpiar conversación"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Limpiar</span>
            </button>
          </div>
        </div>

        {editingName && (
          <div className="mt-3">
            <NamePersonalizationCard
              compact
              currentName={userName}
              onSaveName={onSaveName}
              onClose={() => setEditingName(false)}
            />
          </div>
        )}
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto bg-[#F8F6F0]/60 px-4 py-5 sm:border-x sm:border-[#EAE6DC] sm:bg-white/50 sm:px-6">
        <div className="space-y-5">
          {messages.map((msg) => {
            const isAssistant = msg.role === 'assistant';
            const isSpeaking = speakingId === msg.id;

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
              >
                <div
                  className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed ${
                    isAssistant
                      ? 'border border-[#EAE6DC] bg-white text-[#2C2B29] shadow-[0_1px_6px_rgba(44,43,41,0.03)]'
                      : 'bg-[#A68A38] text-white'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                {isAssistant && (
                  <button
                    type="button"
                    onClick={() => handleToggleSpeak(msg)}
                    className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-[#6E6B64] transition-colors hover:bg-[#EAE6DC]/50 hover:text-[#2C2B29] cursor-pointer"
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="h-3 w-3 fill-[#A68A38] text-[#A68A38]" />
                        <span className="text-[#A68A38]">Detener</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#A68A38]" />
                        <span>Escuchar</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}

          {isSending && (
            <div className="flex items-start">
              <div className="rounded-2xl border border-[#EAE6DC] bg-white px-4 py-3 text-sm text-[#6E6B64]">
                Escribiendo con calma para ti...
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
              {errorMsg}
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Bottom Input Bar */}
      <div className="border-t border-[#EAE6DC] bg-white px-3 py-3 sm:mb-4 sm:rounded-b-2xl sm:border sm:px-5">
        {voiceNote && (
          <p className="mb-2 text-center text-xs text-[#6E6B64]">{voiceNote}</p>
        )}

        <form onSubmit={handleSend} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe lo que sientes..."
            disabled={isSending}
            className="min-h-[44px] flex-1 rounded-xl border border-[#EAE6DC] bg-[#F8F6F0]/65 px-4 py-2.5 text-sm text-[#2C2B29] placeholder:text-[#6E6B64]/75 focus:border-[#A68A38] focus:bg-white focus:outline-none disabled:opacity-60"
          />

          <button
            type="button"
            onClick={handleToggleMic}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              isListening
                ? 'border-[#A68A38] bg-[#A68A38] text-white'
                : 'border-[#A68A38]/40 bg-[#F8F6F0] text-[#A68A38] hover:border-[#A68A38]'
            }`}
            aria-label={isListening ? 'Detener dictado por voz' : 'Dictar mensaje por voz'}
            title={isListening ? 'Detener dictado' : 'Dictar por voz'}
          >
            {isListening ? <MicOff className="h-4.5 w-4.5" /> : <Mic className="h-4.5 w-4.5" />}
          </button>

          <button
            type="submit"
            disabled={!input.trim() || isSending}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#A68A38] text-white transition-colors hover:bg-[#8F752B] disabled:opacity-45 cursor-pointer"
            aria-label="Enviar mensaje"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>

        <p className="mt-2 text-center text-[11px] text-[#6E6B64]">
          Sin juicio, sin señalamientos. Solo apoyo.
        </p>
      </div>
    </div>
  );
};
