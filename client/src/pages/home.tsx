import { useState } from "react";
import { useCreateClick } from "@/hooks/use-clicks";
import { ClickButton } from "@/components/ClickButton";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MousePointerClick, Clock, Calendar, Hash, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { type Click } from "@shared/schema";

export default function Home() {
  const [lastClick, setLastClick] = useState<Click | null>(null);
  const createClick = useCreateClick();
  
  const handleBtnClick = (buttonName: string) => {
    createClick.mutate(
      { button: buttonName },
      {
        onSuccess: (data) => {
          setLastClick(data);
        },
      }
    );
  };

  const buttons = ["Botão 1", "Botão 2", "Botão 3", "Botão 4"];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="backdrop-blur-xl bg-slate-900/40 border-slate-800 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          
          <CardHeader className="text-center pb-2 pt-8 relative z-10">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-4 border border-indigo-500/20 shadow-lg shadow-indigo-500/5">
              <MousePointerClick className="w-6 h-6 text-indigo-400" />
            </div>
            <CardTitle className="text-3xl font-display text-white tracking-tight">
              Registo de Cliques
            </CardTitle>
            <CardDescription className="text-slate-400 text-lg mt-2 font-normal">
              Clica num botão para registar na base de dados.
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6 sm:p-8 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {buttons.map((btn) => (
                <ClickButton
                  key={btn}
                  label={btn}
                  onClick={() => handleBtnClick(btn)}
                  isLoading={createClick.isPending && createClick.variables?.button === btn}
                  disabled={createClick.isPending}
                />
              ))}
            </div>

            <Separator className="bg-slate-800/60 mb-8" />

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider pl-1">
                Último clique
              </h3>
              
              <div className="min-h-[100px] rounded-2xl bg-slate-950/50 border border-slate-800/60 p-1">
                <AnimatePresence mode="wait">
                  {lastClick ? (
                    <motion.div
                      key={lastClick.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className="h-full w-full p-4 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <span className="text-xl font-medium text-white font-display">
                          {lastClick.button}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <Badge variant="secondary" className="bg-slate-800 hover:bg-slate-700 text-slate-300 gap-1.5 py-1.5 px-3">
                          <Hash className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Nº {lastClick.seq}</span>
                        </Badge>
                        <Badge variant="secondary" className="bg-slate-800 hover:bg-slate-700 text-slate-300 gap-1.5 py-1.5 px-3">
                          <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                          <span>{lastClick.date}</span>
                        </Badge>
                        <Badge variant="secondary" className="bg-slate-800 hover:bg-slate-700 text-slate-300 gap-1.5 py-1.5 px-3">
                          <Clock className="w-3.5 h-3.5 text-indigo-400" />
                          <span>{lastClick.time}</span>
                        </Badge>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="h-full flex flex-col items-center justify-center p-8 text-center"
                    >
                      <p className="text-slate-500 font-medium">Ainda não houve cliques.</p>
                      <p className="text-slate-600 text-sm mt-1">Interage com os botões acima para começar.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <p className="text-center text-slate-600 text-sm mt-6 font-medium">
          Sistema de Registo v1.0 • Desenvolvido com React & Node.js
        </p>
      </motion.div>
    </div>
  );
}
