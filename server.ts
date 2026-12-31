import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface IncomingChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error: 'No se encontró la clave de Gemini en el servidor. Configura GEMINI_API_KEY en Settings > Secrets.',
        });
      }

      const body = req.body as {
        messages?: IncomingChatMessage[];
        userName?: string;
      };

      const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
      const trimmedMessages = rawMessages
        .filter(
          (m): m is IncomingChatMessage =>
            Boolean(m) &&
            (m.role === 'user' || m.role === 'assistant') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0
        )
        .slice(-8);

      if (trimmedMessages.length === 0) {
        return res.status(400).json({ error: 'Escribe un mensaje para comenzar.' });
      }

      const cleanName =
        typeof body?.userName === 'string'
          ? body.userName.trim().slice(0, 40)
          : '';

      const systemInstruction = [
        'Eres el acompañante emocional de "Strong for Life" ("Fortaleciendo almas, un corazón a la vez").',
        'Tu propósito es escuchar sin juzgar, validar con ternura y respeto las emociones de la persona, y ofrecer aliento genuino, cercano y práctico en español.',
        cleanName
          ? `La persona prefiere que la llames "${cleanName}". Usa su nombre de forma cálida y natural en la conversación cuando se sienta oportuno, sin repetirlo en cada frase.`
          : 'La persona prefirió continuar sin compartir su nombre. Mantén un trato cercano, cálido y respetuoso.',
        'Reglas esenciales:',
        '- Responde siempre en español claro, cálido, humano y sereno.',
        '- Nunca diagnostiques médicamente ni presuntas condiciones clínicas ni recetes tratamientos.',
        '- Si percibes una crisis grave o riesgo de autolesión, acompaña con empatía y sugiere suavemente buscar apoyo profesional inmediato o llamar a una línea de ayuda de su país.',
        '- Sé conciso pero profundo: 2 a 4 oraciones o dos párrafos breves y fáciles de leer, terminando cuando ayude con una pregunta suave o un paso pequeño y alcanzable.',
        '- No uses tecnicismos, no juzgues, no regañes. Solo apoyo genuino.',
      ].join('\n');

      const contents = trimmedMessages.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.text.trim() }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-lite',
        contents,
        config: {
          systemInstruction,
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        return res.status(502).json({
          error: 'No pude generar una respuesta en este momento. Intenta de nuevo en unos segundos.',
        });
      }

      return res.json({ reply: replyText });
    } catch (error) {
      console.error('Error en /api/chat:', error);
      const message =
        error instanceof Error ? error.message : 'Error inesperado al conectar con el acompañamiento.';
      return res.status(500).json({
        error: `Ocurrió un inconveniente al responder (${message}). Por favor, intenta nuevamente.`,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Strong for Life server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
