import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useState } from "react";

// Corazones flotando de fondo
const FloatingHearts = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {Array.from({ length: 18 }).map((_, i) => (
      <motion.div
        key={i}
        initial={{ y: "110%", x: `${Math.random() * 100}%`, opacity: 0 }}
        animate={{ y: "-10%", opacity: [0, 1, 1, 0] }}
        transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, delay: Math.random() * 5 }}
        className="absolute"
      >
        <Heart className="w-6 h-6 text-rose-400 fill-rose-300 drop-shadow" />
      </motion.div>
    ))}
  </div>
);

// Confeti de corazones cuando dice que sí
const ConfettiHearts = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {Array.from({ length: 28 }).map((_, i) => (
      <motion.div
        key={i}
        initial={{ y: "-10%", x: `${Math.random() * 100}%`, rotate: 0, opacity: 0 }}
        animate={{ y: "110%", rotate: 360, opacity: [0, 1, 1, 0] }}
        transition={{ duration: 3 + Math.random() * 3, delay: Math.random(), ease: "easeIn" }}
        className="absolute"
      >
        <Heart className="w-5 h-5 text-pink-500 fill-pink-400" />
      </motion.div>
    ))}
  </div>
);

export default function SanValentinParaLeslie() {
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);

  const noTexts = [
    "¿NO? 💔",
    "Piénsalo otra vez 😅",
    "Prometo flores y chocolates 🌹🍫",
    "Última oportunidad… 👀",
  ];

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-pink-200 via-rose-200 to-fuchsia-200 p-4">
      <FloatingHearts />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-xl"
      >
        <Card className="rounded-3xl shadow-2xl bg-white/80 backdrop-blur">
          <CardContent className="relative p-6 sm:p-10 text-center space-y-6">
            <AnimatePresence>
              {accepted && <ConfettiHearts />}
            </AnimatePresence>

            {!accepted ? (
              <>
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="flex justify-center"
                >
                  <Heart className="w-20 h-20 text-rose-600 fill-rose-500 drop-shadow-lg" />
                </motion.div>

                <h1 className="text-4xl sm:text-5xl font-extrabold text-rose-700">
                  Para, mi Les ❤️
                </h1>

                <p className="text-base sm:text-lg text-rose-900 leading-relaxed">
                  Quería escribirte esta pequeña carta porque lo nuestro merece algo especial.
                  Gracias por cada risa, cada abrazo y cada momento bonito que compartimos.
                  Me haces muy feliz y quiero seguir sumando recuerdos contigo.
                </p>

                <p className="text-2xl sm:text-3xl font-semibold text-rose-700">
                  ¿Quieres ser mi San Valentín? 💌
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      className="rounded-2xl text-lg bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 shadow-lg"
                      onClick={() => setAccepted(true)}
                    >
                      ¡Sí, obvio! 💖
                    </Button>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      size="lg"
                      className="rounded-2xl text-lg border-rose-400 text-rose-700"
                      onClick={() => setNoCount((c) => c + 1)}
                    >
                      {noTexts[Math.min(noCount, noTexts.length - 1)]}
                    </Button>
                  </motion.div>
                </div>

                <p className="text-sm text-rose-600 pt-4">
                  Hecho con mucho cariño, solo para ti.
                </p>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  className="flex justify-center"
                >
                  <Heart className="w-24 h-24 text-rose-600 fill-rose-500 drop-shadow-lg" />
                </motion.div>

                <h2 className="text-4xl sm:text-5xl font-extrabold text-rose-700">
                  ¡Sabía que dirías que sí! 💘
                </h2>

                <p className="text-lg text-rose-900 leading-relaxed">
                  Gracias, mi Amor. El sábado será nuestro día juntitos. Este es solo uno de muchos
                  San Valentines juntos, y prometo seguir cuidándote y haciéndote sonreír.
                </p>

                <p className="text-2xl font-semibold text-rose-700">Te amo muchísimo ❤️</p>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    className="rounded-2xl bg-gradient-to-r from-fuchsia-500 to-rose-500 hover:from-fuchsia-600 hover:to-rose-600 shadow-lg"
                    onClick={() => setAccepted(false)}
                  >
                    Volver a leer la carta
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
