import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Msg = { from: 'bot' | 'user'; text: string };

const MAPS = 'https://maps.app.goo.gl/j3Fm6bqbEneb9dia7';

const intents: { keys: string[]; answer: string }[] = [
  {
    keys: ['समय', 'दर्शन', 'कब', 'खुला', 'timing', 'time', 'open'],
    answer: 'दर्शन समय: प्रातः 6:00 बजे से रात्रि 10:00 बजे तक, सभी दिन खुला रहता है। 🙏',
  },
  {
    keys: ['पता', 'कहाँ', 'कहां', 'स्थान', 'रास्ता', 'पहुंच', 'location', 'address', 'map', 'where'],
    answer: `देवनारायण मंदिर, हरि हर नगर, फंदा कला, भोपाल (म.प्र.)।\nGoogle Maps: ${MAPS}`,
  },
  {
    keys: ['फोन', 'नंबर', 'संपर्क', 'ईमेल', 'contact', 'phone', 'call', 'email', 'whatsapp'],
    answer:
      'फोन: +91 93998 63108, +91 79744 67551\nईमेल: sumitchouhan7551@gmail.com\nWhatsApp ग्रुप और सोशल मीडिया लिंक "संपर्क" सेक्शन में हैं।',
  },
  {
    keys: ['आयोजन', 'कथा', 'कार्यक्रम', 'महोत्सव', 'प्राण', 'event', 'katha'],
    answer:
      '1) श्री देव नारायण प्राण प्रतिष्ठा एवं कथा महोत्सव: 28 अप्रैल से 4 मई 2025।\n2) श्री राम स्थापना दिवस महोत्सव: 31 दिसंबर 2025, सप्तदिवसीय देवनारायण कथा और 11000 राम नाम जाप।\nफोटो "आयोजन" और "गैलरी" सेक्शन में देखें।',
  },
  {
    keys: ['इतिहास', 'निर्माण', 'किसने', 'बनवाया', 'history', 'built'],
    answer:
      'मंदिर का निर्माण श्री राजमल सिंह चौहान एवं परिवार (बाखुल वाले) ने कराया, जिसमें सागर सिंह चौहान की मुख्य भूमिका रही। विस्तार "मंदिर" सेक्शन में है।',
  },
  {
    keys: ['देवनारायण', 'भगवान', 'कौन', 'लीला', 'devnarayan', 'who'],
    answer:
      'देवनारायण भगवान राजस्थान और मध्य प्रदेश में पूजे जाने वाले लोक देवता हैं, जिन्हें भगवान विष्णु का अवतार माना जाता है। "परिचय" सेक्शन में और पढ़ें।',
  },
  {
    keys: ['प्रवेश', 'शुल्क', 'फीस', 'पोशाक', 'फोटो', 'fee', 'ticket', 'dress', 'photo'],
    answer: 'प्रवेश निःशुल्क है। सभ्य व पारंपरिक वस्त्र अपेक्षित हैं। फोटोग्राफी अनुमति के साथ।',
  },
  {
    keys: ['जय', 'नमस्ते', 'हेलो', 'hello', 'hi', 'namaste'],
    answer: 'जय देवनारायण भगवान की! 🙏 मैं आपकी कैसे सहायता कर सकता हूँ?',
  },
];

const quick = ['दर्शन समय', 'मंदिर का पता', 'आयोजन', 'संपर्क'];
const fallback =
  'क्षमा करें, मुझे इसका उत्तर नहीं पता। कृपया दर्शन समय, पता, आयोजन या संपर्क के बारे में पूछें, या सीधे फोन करें: +91 93998 63108।';

function reply(input: string) {
  const q = input.toLowerCase();
  return intents.find((i) => i.keys.some((k) => q.includes(k)))?.answer ?? fallback;
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: 'जय देवनारायण भगवान की! 🙏 आप क्या जानना चाहते हैं?' },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, open]);

  const send = (value: string) => {
    const v = value.trim();
    if (!v) return;
    setMsgs((m) => [...m, { from: 'user', text: v }, { from: 'bot', text: reply(v) }]);
    setText('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[28rem]"
          >
            <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-4 py-3 flex items-center justify-between">
              <span className="font-bold">देव दरबार सहायक 🙏</span>
              <button onClick={() => setOpen(false)} aria-label="चैट बंद करें">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-orange-50">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm whitespace-pre-line break-words ${
                      m.from === 'user'
                        ? 'bg-orange-600 text-white rounded-br-sm'
                        : 'bg-white text-gray-800 shadow rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="px-3 pt-2 flex flex-wrap gap-2 border-t">
              {quick.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-xs bg-orange-100 text-orange-700 hover:bg-orange-200 px-3 py-1 rounded-full"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(text);
              }}
              className="p-3 flex gap-2"
            >
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="अपना प्रश्न लिखें..."
                className="flex-1 border rounded-full px-4 py-2 text-sm outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                aria-label="भेजें"
                className="bg-orange-600 hover:bg-orange-700 text-white rounded-full w-10 h-10 flex items-center justify-center"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="चैट खोलें"
        className="ml-auto flex w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-xl items-center justify-center hover:scale-105 transition-transform"
      >
        {open ? <X size={26} /> : <MessageCircle size={26} />}
      </button>
    </div>
  );
}
