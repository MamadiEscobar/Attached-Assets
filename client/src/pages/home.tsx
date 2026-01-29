import { useState } from "react";
import { useCreateClick } from "@/hooks/use-clicks";
import { ClickButton } from "@/components/ClickButton";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MousePointerClick, Clock, Calendar, Hash, CheckCircle2, HelpCircle, BookOpen, Info, Database, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { type Click } from "@shared/schema";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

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
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-6 lg:p-8 bg-[#0f172a]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl px-2 sm:px-0"
      >
        <Card className="backdrop-blur-xl bg-white/5 border-white/10 shadow-2xl overflow-hidden rounded-2xl sm:rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          
          <CardHeader className="text-center pb-2 pt-6 sm:pt-8 relative z-10 px-4">
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors">
                    <HelpCircle className="w-5 h-5" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-900 border-slate-800 text-slate-200 max-w-md">
                  <DialogHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <DialogTitle className="text-xl font-display text-white">Manual do Utilizador</DialogTitle>
                    </div>
                    <DialogDescription className="text-slate-400">
                      Bem-vindo ao sistema de registo de cliques.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <section className="space-y-3">
                      <div className="flex items-center gap-2 text-indigo-400 font-medium">
                        <MousePointerClick className="w-4 h-4" />
                        <h4>Como Registar</h4>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Clica em qualquer um dos 4 botões coloridos no painel principal. Cada clique é enviado para a base de dados em tempo real.
                      </p>
                    </section>
                    <section className="space-y-3">
                      <div className="flex items-center gap-2 text-indigo-400 font-medium">
                        <Info className="w-4 h-4" />
                        <h4>Visualização</h4>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        A secção "Último clique" mostra os detalhes do registo mais recente: o nome do botão, o número sequencial do dia e o carimbo de data/hora.
                      </p>
                    </section>
                    <section className="space-y-3">
                      <div className="flex items-center gap-2 text-indigo-400 font-medium">
                        <Database className="w-4 h-4" />
                        <h4>Exportação</h4>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Utiliza o botão no fundo da página para descarregar um ficheiro CSV com todo o histórico de cliques para análise no Excel.
                      </p>
                    </section>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-3 sm:mb-4 border border-indigo-500/20 shadow-lg shadow-indigo-500/5">
              <MousePointerClick className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400" />
            </div>
            <CardTitle className="text-2xl sm:text-3xl font-display text-white tracking-tight">
              Registo de Cliques
            </CardTitle>
            <CardDescription className="text-slate-400 text-base sm:text-lg mt-1 sm:mt-2 font-normal">
              Clica num botão para registar na base de dados.
            </CardDescription>
          </CardHeader>

          <CardContent className="p-4 sm:p-8 relative z-10">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {buttons.map((btn) => (
                <ClickButton
                  key={btn}
                  label={btn}
                  onClick={() => handleBtnClick(btn)}
                  isLoading={createClick.isPending && createClick.variables?.button === btn}
                  disabled={createClick.isPending}
                  className="text-sm sm:text-base py-3 sm:py-4 h-auto"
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
                      <div className="flex items-center gap-3 mb-2 sm:mb-0">
                        <div className="p-1.5 sm:p-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="text-lg sm:text-xl font-medium text-white font-display">
                          {lastClick.button}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-2 w-full sm:w-auto">
                        <Badge variant="secondary" className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 gap-1.5 py-1 sm:py-1.5 px-2.5 sm:px-3 text-xs sm:text-sm">
                          <Hash className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-400" />
                          <span>Nº {lastClick.seq}</span>
                        </Badge>
                        <Badge variant="secondary" className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 gap-1.5 py-1 sm:py-1.5 px-2.5 sm:px-3 text-xs sm:text-sm">
                          <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-400" />
                          <span>{lastClick.date}</span>
                        </Badge>
                        <Badge variant="secondary" className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 gap-1.5 py-1 sm:py-1.5 px-2.5 sm:px-3 text-xs sm:text-sm">
                          <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-400" />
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

        <div className="mt-8 flex justify-center">
          <a 
            href="/api/export/csv" 
            download 
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800/40 hover:bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-white transition-all duration-200 text-sm font-medium backdrop-blur-sm"
            data-testid="link-download-csv"
          >
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Download className="w-4 h-4" />
            </div>
            Download CSV de Dados
          </a>
        </div>
      </motion.div>
    </div>
  );
}
