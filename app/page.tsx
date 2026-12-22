"use client";
import Link from "next/link";
import { useEffect, useMemo, useState,useRef } from "react";
import Image from "next/image";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { Heart, X, Skull, Flame,PhoneCall,Phone,PhoneOff,} from "lucide-react";
import { generateDay, type DayProfile,CANONICAL_PROFILES,FINAL_PROFILE} from "./profiles";
import { Undo2 } from "lucide-react";
import { FINAL_DAY_PROFILES } from "./profiles";
import { Input } from "./components/ui/input";
import { FaLocationDot } from "react-icons/fa6";
import "./style.css";
type Phase =
  | "story"
  | "intro"
  | "swiping"
  | "verdict"
  | "match" 
  | "result"
  | "jumpscare"
  | "reward"
  | "systemError"
  | "lucasCall"
  | "won"
  | "won2"
  | "statistics";
//chave para acessar o localstorage
const STORAGE_KEY = "tindeath::v1";
type Save = { day: number; runSeed: string };
//funçao faz verificão dos dias e depois tenta pega os resultados no localstorage
function loadSave(): Save {
  if (typeof window === "undefined") return { day: 1, runSeed: "seed-1" };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Save;
  } catch {}
  return { day: 1, runSeed: `seed-${Date.now()}` };
}
//salva as informaçoes no localstorage
function saveSave(s: Save) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {}
}
//funcao principal
export default function TindeathGame() {
 const [save, setSave] = useState<Save>({
  day: 1,
  runSeed: `seed-${Date.now()}`,
});
  const [phase, setPhase] = useState<Phase>("story");
  const [index, setIndex] = useState(0);
  const [swipes, setSwipes] = useState<("match" | "reject")[]>([]);
  const [lastWrong, setLastWrong] = useState<string | null>(null);
  const [pendingDeath, setPendingDeath] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const JUMPSCARES = [
  "/monstroo.png",
];
const [gameStats, setGameStats] = useState({
  startTime: 0,
  anomalyErrors: 0,
  matches: 0,
  totalAnomalies: 0,
  totalTime: 0,
});


const [matchedAnomaly, setMatchedAnomaly] = useState<DayProfile | null>(null);
const profileIndex = Number(
  matchedAnomaly?.id.replace(/[pf]/g, "") ?? 1
) - 1;
const finalProfile = FINAL_DAY_PROFILES[profileIndex];
const [anomalyMessage, setAnomalyMessage] = useState("");
const [typing, setTyping] = useState(false);
//loop na musica do jogo
function restartAudio() {
  if (audioRef.current) {
    audioRef.current.currentTime = 0;
    audioRef.current.play();
  }
}
  //procura se os perfis com e sem anomalias gera e salva o dia
  const profiles = useMemo<DayProfile[]>(
    () => generateDay(save.runSeed, save.day),
    [save.runSeed, save.day],
  );
  const anomaliesExist = profiles.some((p) => p.hasAnomaly);
  const startedAudioRef = useRef(false);
  //efeito para configuraçao do audio e loop
useEffect(() => {
  const audio = new Audio("/haha2.mp3");
  audio.loop = true;
  audio.volume = 0.2;
  audioRef.current = audio;
  audioRef.current.play();
  return () => {
    audio.pause();
  };
}, []);
//funçao disparada quando começa um novo dia no jogo 
 function startDay() {
  setIndex(0);
  setSwipes([]);
  setLastWrong(null);
  setGameStats((prev) => ({
  ...prev,
  startTime: prev.startTime || Date.now(),
  totalAnomalies:
    prev.totalAnomalies +
    profiles.filter((profile) => profile.hasAnomaly).length,
}));
  setPhase("swiping");
//condiçao para restart do audio
  if (!startedAudioRef.current) {
    restartAudio();
    startedAudioRef.current = true;
  }
}
//funçao para voltar ao perfil anterior
  function goBack() {
  if (index > 0) {
    setIndex(index - 1);
    setSwipes((prev) => prev.slice(0, -1));
  }
}
const [userMessage, setUserMessage] = useState("");
const [sentMessage, setSentMessage] = useState("");
useEffect(() => {
  //verifica se a pessoa deu match com uma anomalia e dispara uma mensagem
  if (phase !== "match") return;
// dispara a funçao sendMessage e time-out para a pessoa responder mensagem
  const timer = setTimeout(() => {
    if (!userMessage.trim() && matchedAnomaly) {
      sendMessage();
    }
  }, 10000);

  return () => clearTimeout(timer);
}, [phase, userMessage, matchedAnomaly]);
 function swipe(dir: "match" | "reject") {
  if (dir === "match") {
  setGameStats((prev) => ({
    ...prev,
    matches: prev.matches + 1,
  }));
}
  const next = [...swipes, dir];
  setSwipes(next);
  const current = profiles[index];
  //caso se a pessoa der match com anomalia
  if (
    dir === "match" &&
    current?.hasAnomaly &&
    save.day !== 1 &&
    save.day !== 10
  ) {
    setMatchedAnomaly(current);
    setAnomalyMessage("");
    setTyping(false);
    setPhase("match");
    return;
  }
  // Final secreto do dia 10
if (
  save.day === 10 &&
  dir === "match" &&
  current.id === "f5"
) {
  setMatchedAnomaly(current);
  setPhase("lucasCall");
  return;
}
  //verifica se o usuario acertou ou errou
  if (index + 1 >= profiles.length) {
    setPhase("verdict");
  } else {
    setIndex(index + 1);
  }
}
const creepyMessages = [
  "oi... eu já tô na sua porta haha",
  "valeu pelo match agora... não se vire.",
  "vc mora no número {n}, certo? to subindo.",
  "te vi pela janela agora. continua deslizando.",
  "vc não devia ter dado match comigo...",
  "cuidado eu posso esta em sua casa😈",
  "estou embaixo da sua cama..."
];
//funçao dispara mensagem de match para usuario
function sendMessage() {
  if (!matchedAnomaly) return;

  setSentMessage(userMessage);
  setUserMessage("");

  setTimeout(() => {
    setTyping(true);

    const msg =
      creepyMessages[
        Math.floor(Math.random() * creepyMessages.length)
      ].replace(
        "{n}",
        String(Math.floor(Math.random() * 999))
      );

    let i = 0;

    const interval = setInterval(() => {
      i++;
      setAnomalyMessage(msg.slice(0, i));
//verfica o texto da mensagem dispara o reset para resetar os dias e dispara um timeout para a mensagem antes de resetar
      if (i >= msg.length) {
        clearInterval(interval);

        setTimeout(() => {
          const reset = {
            day: 1,
            runSeed: `seed-${Date.now()}`
          };

          setSave(reset);
          saveSave(reset);

          setLastWrong(
            `Você deu match com ${matchedAnomaly.name}. Era uma anomalia.`
          );

          restartAudio();
          setPendingDeath(true);
          setPhase("jumpscare");
        }, 1200);
      }
    }, 60);
  }, 1000);
}
//funçao para Jumpscare no jogo que dispara uma imagem com um time-out
 function Jumpscare({
  onFinish,
}: {
  onFinish: () => void;
}) {
  const [image] = useState(
    () =>
      JUMPSCARES[
        Math.floor(Math.random() * JUMPSCARES.length)
      ]
  );

  useEffect(() => {
    // Para a música atual do jogo
    if (audioRef.current) {
      audioRef.current.pause();
    }
      // Retoma a música após 7 segundos
  const resumeTimer = setTimeout(() => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  }, 200);

    // Finaliza o jumpscare após 700ms
  const finishTimer = setTimeout(() => {
    onFinish();
  }, 200);

    return () => {
      clearTimeout(resumeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-black animate-pulse">
      <img
        src={image}
        alt="Jumpscare"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

 function answer(foundAnomaly: boolean) {
  // Dia 1: nunca mata o jogador
  if (save.day === 1) {
    const next = { ...save, day: 2 };
    setSave(next);
    saveSave(next);
    setPhase("result");
    return;
  }
  if (save.day === 10) {
  setPhase("won2");
  return;
}
  const correct = foundAnomaly === anomaliesExist;
  if (!correct) {
  setGameStats((prev) => ({
    ...prev,
    anomalyErrors:
      prev.anomalyErrors +
      (anomaliesExist && !foundAnomaly ? 1 : 0),

    matches:
      prev.matches +
      (anomaliesExist && foundAnomaly ? 1 : 0),
  }));
}
//verifica se o jogador perdeu o jogo
 if (!correct) {
  const next = { day: 1, runSeed: `seed-${Date.now()}` };
  setSave(next);
  saveSave(next);
//dispara um texto para o usuario na tela
  setLastWrong(
    anomaliesExist
      ? "Havia anomalia. Você não percebeu. Ela já está em sua casa..."
      : "Ele te encontrou. Você não percebeu. É tarde demais..."
  );
 restartAudio();
  setPendingDeath(true);
  setPhase("jumpscare");
  return;
}
//verifica se usuario chegou no dia 9 para resgatar recompensa
  if (save.day == 9) {
    restartAudio();
    setPhase("reward");
    return;
  }
  //dispara a funcao se o usuario acertar o dia e pula pro prox dia
  const next = { ...save, day: save.day + 1 };
  setSave(next);
  saveSave(next);
  setPhase("result");
}
//funçao para resetar para o começo
  function resetRun() {
    const next = { day: 1, runSeed: `seed-${Date.now()}` };
    setSave(next);
    saveSave(next);
    setPhase("intro");
    restartAudio();
  }
//funçao para resgatar sua recompensa no final
 function RewardIntro({
  onContinue,
}: {
  onContinue: () => void;
}) {
  const [step, setStep] = useState(0);
  const texts = [
     "...",
    "Parabens Você sobreviveu.",
    "Ninguém chegou tão longe...",
    "Eles estao felizes por voce.",
    "Voce se comportou tão bem",
    "agora eles estao te esperando...",
    "",
    "para receber sua recompensa :)"
  ];
  useEffect(() => {
    //verifica os textos e lança um time-out para eles aparecerem
    if (step < texts.length - 1) {
      const timer = setTimeout(() => {
        setStep((s) => s + 1);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [step]);
  
  return (
    <Card className="p-8 bg-black border-0 text-center">
      <div className="min-w-[300px] min-h-[250px] flex items-center justify-center">
<p
  key={`text-${step}`}
  className="text-lg text-red-100 animate-in fade-in duration-1000"
>
  {texts[step]}
</p>
      </div>

      {step === texts.length - 1 && (
        <Button
          onClick={onContinue}
          className="w-full bg-red-700 hover:bg-red-800"
        >
          Receber recompensa
        </Button>
      )}
    </Card>
  );
}

  return (
    <main className="min-h-screen text-foreground flex flex-col items-center px-1 py-2">
       {phase !== "story" && <Header day={save.day} />}
      <div className=" w-full max-w-md flex-1 flex flex-col items-stretch justify-center">
        {phase === "story" && (
  <StoryIntro onContinue={() => setPhase("intro")} />
)}

{phase === "systemError" && (
  <SystemError
    onFinish={() => {
      const next = {
        ...save,
        day: 10,
      };

      setSave(next);
      saveSave(next);

      setPhase("intro");
    }}
  />
)}
{phase === "intro" && (
  <Intro onStart={startDay} day={save.day} />
)}
        {phase === "swiping" && (
          <SwipeView
  profile={profiles[index]}
  index={index}
  total={profiles.length}
  onSwipe={swipe}
  onBack={goBack}
  day={save.day}
/>
        )}
        
    {phase === "match" && matchedAnomaly && (() => {
  const profileIndex = Number(
    matchedAnomaly.id.replace(/[pf]/g, "")
  ) - 1;
  const finalProfile = FINAL_DAY_PROFILES[profileIndex];
  return (
   <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 via-red-400 to-purple-700 p-6 animate-in fade-in duration-[1000ms]">
    <h1 className=" text-red-600 text-5xl font-bold mb-2 tracking-wider drop-shadow-lg">
      It's a Match<b className="text-red-600"> ‪‪❤︎‬</b>
    </h1>
    
    <p className="text-white/90 mb-8 text-center">
      Você e {matchedAnomaly.name} curtiram um ao outro 😍 mande sua mensagem...
    </p>
     

    <div className="flex items-center gap-4 mb-5">
  <img
  src={finalProfile?.photos[0] ?? matchedAnomaly.photos[1]}
  alt={matchedAnomaly.name}
  className="w-70 h-70 rounded-full object-cover shadow-2xl"
/>
    </div>
    <Card className=" border-2 border-red-800 w-full max-w-sm p-4 mb-4 min-h-[80px] bg-white">
     {sentMessage && (
    <div className="mb-3 text-right">
      <span className="text-xs text-gray-500">Me</span>
      <p className="text-black">{sentMessage}</p>
    </div>
  )}
  
  {anomalyMessage && (
    <div>
      <span className="text-xs text-gray-500">
        {matchedAnomaly.name}
      </span>
      <p className="text-black">
        {anomalyMessage}
        <span className="animate-pulse">|</span>
      </p>
    </div>
  )}
      {anomalyMessage ? (
        <div className="flex flex-col gap-1">
          <span className="text-xs text-black text-muted-foreground">
            {matchedAnomaly.name}
          </span>
        </div>
      ) : (      
 <Input
  value={userMessage}
  onChange={(e) => setUserMessage(e.target.value)}
  placeholder="Digite uma mensagem..."
  className="w-full !bg-white max-w-sm !border-red-800 placeholder:text-zinc-400 text-black"
/>
      )}
    </Card>

    <Button
      onClick={sendMessage}
      disabled={typing}
      size="lg"
      className=" border border-white/40 w-full max-w-sm bg-red-700 text-white hover:bg-red-800 font-bold"
    >
      {typing ? "Digitando..." : "Enviar mensagem"}
    </Button>
  </div>
  );
})()}

        {phase === "reward" && (
  <RewardIntro
    onContinue={() => {
      const next = {
        ...save,
        day: 10,
      };
      setSave(next);
      saveSave(next);
      setPhase("systemError");
    }}
  />
)}
        {phase === "verdict" && <Verdict onAnswer={answer} day={save.day} />}
        {phase === "jumpscare" && (
  <Jumpscare
    onFinish={() => {
      setPhase("result");
    }}
  />
)}
        {phase === "result" && (
          <ResultView
            died={!!lastWrong}
            message={lastWrong}
            nextDay={save.day}
            onNext={() => setPhase("intro")}
            onReset={resetRun}
          />
        )}
      {phase === "lucasCall" && (
  <WonView
    onContinue={() => setPhase("won2")}
  />
)}

{phase === "won2" && (
  <WonView2
    onReset={() => {
      setGameStats((prev) => ({
        ...prev,
        totalTime: Date.now() - prev.startTime,
      }));

      setPhase("statistics");
    }}
  />
)}
{phase === "statistics" && (
  <StatisticsView
    stats={gameStats}
    onRestart={() => {
      setGameStats({
        startTime: 0,
        anomalyErrors: 0,
        matches: 0,
        totalAnomalies: 0,
        totalTime: 0,
      });

      resetRun();
    }}
  />
)}
      </div>
      <Footer />
    </main>
  );
}
type GameStats = {
  startTime: number;
  anomalyErrors: number;
  matches: number;
  totalAnomalies: number;
  totalTime: number;
};

function StatisticsView({
  stats,
  onRestart,
}: {
  stats: GameStats;
  onRestart: () => void;
}) {
  const minutes = Math.floor(stats.totalTime / 60000);
  const seconds = Math.floor((stats.totalTime % 60000) / 1000);

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center p-5">
      <Card className="w-full max-w-md bg-black border border-red-900 p-6 text-white">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-red-600 tracking-widest">
            TINDEATH
          </h1>

          <p className="text-white/50 text-xs tracking-[0.3em] mt-2">
            RELATORIO DA PARTIDA
          </p>

          <h2 className="text-2xl font-bold mt-8">
            Você sobreviveu.
          </h2>

  
        </div>

        <div className="space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex justify-between items-center">
            <span className="text-white/60">Tempo de jogo</span>
            <span className="text-xl font-bold text-white">
              {String(minutes).padStart(2, "0")}:
              {String(seconds).padStart(2, "0")}
            </span>
          </div>

          <div className="bg-red-950/30 border border-red-900 rounded-xl p-4 flex justify-between items-center">
            <span className="text-white/70">Total de Anomalias</span>
            <span className="text-2xl font-black text-red-500">
              {stats.totalAnomalies}
            </span>
          </div>

          <div className="bg-green-950/20 border border-green-900 rounded-xl p-4 flex justify-between items-center">
            <span className=" text-white/70">Matches realizados</span>
            <span className="text-2xl font-black text-green-500">
              {stats.matches}
            </span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-white/30 mb-5">
            SYSTEM STATUS: COMPLETED
          </p>

          <Button
            onClick={onRestart}
            className="w-full bg-red-800 hover:bg-red-700 font-bold"
          >
            Jogar novamente
          </Button>
        </div>
      </Card>
    </div>
  );
}
function StoryIntro({
  onContinue,
}: {
  onContinue: () => void;
}) {
  const [step, setStep] = useState(0);

  const texts = [
    "ultimos dias de junho de 2026...",
    "Há três semanas surgiu um aplicativo de relacionamento chamado Tindeath.",
    "Ninguém sabe quem o criou.",
    "Pessoas começaram a desaparecer após usar.",
    "Os perfis aparecem durante 9 dias e...",
    "mudam durante a noite.",
    "Às vezes... nada muda.",
    "Identifique as anomalias. Recuse o match.",
    "se sobreviver a 9 dias... Voce vence!",
    "Mas se você errar...",
    "Eles encontram você.",
    " haha! boa sorte :)"
  ];

 useEffect(() => {
  if (step < texts.length - 1) {
    const timer = setTimeout(() => {
      setStep((s) => s + 1);
    }, 1800);

    return () => clearTimeout(timer);
  }
  const redirectTimer = setTimeout(() => {
    onContinue();
  }, 1000);

  return () => clearTimeout(redirectTimer);
}, [step, onContinue]);


 return (
  
  <Card className="p-8 bg-black border-0 text-center min-h-[350px] flex flex-col justify-between">
    <div className="flex-1 flex items-center justify-center">
      <p
        key={step}
        className="text-lg text-red-100 animate-in fade-in duration-1000"
      >
        {texts[step]}
      </p>
    </div>

    <div className="flex justify-end">
      <button
        onClick={onContinue}
        className="px-4 py-2 text-sm text-white/40 hover:text-gray-300 transition-colors"
      >
        Pular introdução
      </button>
    </div>
  </Card>
);
}
//funçao tela no dia final
function SystemError({ onFinish }: { onFinish: () => void }) {
  const [step, setStep] = useState(0);
  const [showErrorScreen, setShowErrorScreen] = useState(false);

  const texts = [
    "Inicializando sistema...",
    "Verificando integridade dos perfis...",
    "Nenhuma anomalia encontrada.",
    "ERRO DE IDENTIFICAÇÃO.",
    "USUÁRIO NÃO RECONHECIDO.",
    "REANALISANDO...",
  ];

  // Passa pelos textos
  useEffect(() => {
    if (step < texts.length - 1) {
      const timer = setTimeout(() => {
        setStep((s) => s + 1);
      }, 1000);

      return () => clearTimeout(timer);
    }

    // Terminou os textos
    const timer = setTimeout(() => {
      setShowErrorScreen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [step]);

  // Tela de erro final
  useEffect(() => {
    if (!showErrorScreen) return;

    const timer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, [showErrorScreen, onFinish]);
  //dispara showError efeito no final com textos e depois a tela de error
  if (!showErrorScreen) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <p
          key={step}
          className="text-red-500 text-2xl font-bold animate-in fade-in duration-500"
        >
          {texts[step]}
        </p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center text-red-500">
      <h1 className="text-6xl font-black animate-pulse">
        SYSTEM ERROR
      </h1>

      <p className="mt-6 text-xl">
        Falha ao carregar recompensa...
      </p>

      <p className="mt-2 text-sm opacity-70">
        Código: 0x0000A-NOMALY
      </p>
    </div>
  );
}
//header do jogo
function Header({ day }: { day: number }) {
  return (
    <header className="w-full max-w-md flex items-center justify-between pb-2">
      <div className="flex items-center gap-2">
        <Flame className="size-6 text-primary" />
        <span className="font-black tracking-tight text-xl">
          tin<span className="text-primary">death</span>
        </span>
      </div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground">
        Dia <span className="text-primary font-bold">{day}</span> / 9
      </div>
    </header>
  );
}
//rodape do jogo
function Footer() {
  return (
   <br></br>
  );
}
// intro do jogo 
function Intro({ onStart, day }: { onStart: () => void; day: number }) {
 useEffect(() => {
  //verificaçao dos dias
  if (day > 1 && day !== 10) {
    onStart();
  }
}, [day, onStart]);
//dunçao dispara dia final 10
  function FinalDayIntro({
  onStart,
}: {
  onStart: () => void;
}) {
  const [step, setStep] = useState(0);

  const texts = [
    "voce acordou...dia 10",
  ];
//dispara o texto e verifica o texto depois dispara um timeout
  useEffect(() => {
    if (step < texts.length - 1) {
      const timer = setTimeout(() => {
        setStep((s) => s + 1);
      }, 2500);
        return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onStart();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step, onStart]);

  return (
     <Card className="p-8 bg-black text-center border-0">
      <div className="min-w-[300px] min-h-[250px] flex items-center justify-center">
        <h2
          key={step}
          className="flex align-center text-center text-2xl font-black text-primary animate-in fade-in duration-1000"
        >
          {texts[step]}
        </h2>
      </div>
    </Card>
  );
}
//verifica dia 10 e dispara a finalDayintro
 if (day === 10) {
  return <FinalDayIntro onStart={onStart} />;
}

  return (
    <div>
     
    <Card className="p-6 space-y-10 border border-white/50" style={{ backgroundImage: "url('/back.png')" }}>
      <h1 className="text-3xl font-black leading-tight">
        {day === 1 ? "Bem-vindo ao Tindeath." : `Dia ${day}.`}
        <p className="text-sm text-white/40 ml-2"> version.1.20.14 beta_test app-anomalie</p>
        
      </h1>
    {/* começo do jogo dia 1 */ }
      {day === 1 && (
        <>
          <div className=" justify-center text-center align-center ml-5 p-2 bg-black rounded-xl pt-10 pb-10">
          <p className="text-sm text-muted-foreground leading-relaxed">
          Parabens! Você foi selecionado para participar de um estudo comportamental no app Tindeath.
    <br></br>
    <br></br>
            Hoje você verá os 8 perfis na forma original. Memorize cada nome,idade,
            foto,bio e local. Nos próximos dias, algo pode mudar — ou não. Encontre as
            anomalias e recuse o match.
          </p>
          </div>
          <Button onClick={onStart} className="w-full bg-black text-white border border-white/50 hover:bg-black/70" size="lg">
            Entrar no app
          </Button>
        </>
      )}
    </Card>
    </div>
  );
  
}
  //funçao para carregar o modal dos perfis
function SwipeView({
  profile,
  index,
  total,
  onSwipe,
  onBack,
  day,
}: {
  profile: DayProfile;
  index: number;
  total: number;
  onSwipe: (d: "match" | "reject") => void;
  onBack: () => void;
  day: number;
}) {
  const [photoIdx, setPhotoIdx] = useState(0);
  // Redefinir indice foto quando o perfil for alterado
  useEffect(() => {
    setPhotoIdx(0);
  }, [day, index]);
  const photoCount = profile.photos.length;
  return (
    <div className="space-y-1">
      <div className="flex justify-center">
      <Card
        key={`${day}-${index}`}
        className="overflow-hidden border border-white/30 bg-card animate-in fade-in zoom-in-95 duration-300"
      >
        <div className="relative w-full bg-muted">
           <img
    className="h-120 w-full sm:h-20 md:h-120 lg:h-150 object-cover"
    src={profile.photos[photoIdx]}
    alt=""
  />
          {/* Segmentos de fotos */}
          <div className="absolute top-2 inset-x-2 flex gap-1">
            {Array.from({ length: photoCount }).map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full ${
                  i === photoIdx ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
          {/* Left / right tap zones */}
          <button
            type="button"
            aria-label="Foto anterior"
            onClick={() =>
              setPhotoIdx((p) => (p - 1 + photoCount) % photoCount)
            }
            className="absolute left-0 top-0 h-full w-1/2 focus:outline-none"
          />
          <button
            type="button"
            aria-label="Próxima foto"
            onClick={() => setPhotoIdx((p) => (p + 1) % photoCount)}
            className="absolute right-0 top-0 h-full w-1/2 focus:outline-none"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/80 to-transparent p-4">
            <div className="flex ">
             <h2 className="text-2xl font-black mr-2">{profile.name}</h2>
               <span className="mr-2 mt-1 text-xl font-light text-muted-foreground">
                {profile.age}-
              </span>    
            </div>
          </div>
        </div>
        {/* biografia do perfil */}
        <div className="pl-4 pr-4 pb-0">
          <div className="flex items-center mb-3">
             <FaLocationDot className=" size-3 text-white/90"></FaLocationDot>
              <h2 className="ml-1 text-sm text-foreground/70 font-light">
                {profile.location}
              </h2>
              </div>
          <p className="text-sm leading-relaxed text-foreground/90 h-20">
            {profile.bio}
          </p>
        </div>
       
      </Card>
      </div>
       <div className="flex items-center justify-center gap-20 pt-2">
          <button
    onClick={onBack}
    disabled={index === 0}
    className="size-16 rounded-full border-2 border-yellow-500 bg-yellow-600 flex items-center justify-center"
  >
    <Undo2 className="" />
  </button>
        <button
          onClick={() => onSwipe("reject")}
          aria-label="Recusar"
          className="size-16 rounded-full border-2 border-destructive bg-card text-destructive flex items-center justify-center text-white transition-colors active:scale-95 bg-red-700"
        >
          <X className="size-7" />
        </button>
        <button
          onClick={() => onSwipe("match")}
          aria-label="Match"
          className="size-16 rounded-full border-2 border-green-600 flex items-center justify-center transition-colors active:scale-95 bg-green-700"
        >
          <Heart className="bg-green-700 text-white" />
        </button>
      </div>
    </div>
  );
}
//funçao disparada no final do dia 
function Verdict({
  onAnswer,
  day,
}: {
  onAnswer: (foundAnomaly: boolean) => void;
  day: number;
}) {
  return (
    <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground">
          Fim do dia {day}
        </p>
        <h2 className="text-2xl font-black mt-1">
          Você notou alguma anomalia hoje?
        </h2>
      <br></br>
      <div className="grid grid-cols-2 gap-3">
        <Button
         
          size="lg"
          onClick={() => onAnswer(true)}
          className=" bg-black font-bold border border-red-700 hover:bg-red-700"
        >
          Sim, havia
        </Button>
        <Button
          size="lg"
          onClick={() => onAnswer(false)}
          className=" bg-black font-bold border border-green-700 hover:bg-green-700"
        >
          Tudo normal
        </Button>
      </div>
      </div>
  );
}
//funçao verifica se o usuario acertou ou nao no fim do dia
 function ResultView({
  died,
  message,
  nextDay,
  onNext,
  onReset,
}: {
  died: boolean;
  message: string | null;
  nextDay: number;
  onNext: () => void;
  onReset: () => void;
}) {
  useEffect(() => {
    if (!died) {
      const timer = setTimeout(() => {
        onNext();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [died, onNext]);
  //verificaçao se a pessoa errou
  if (died) {
    return (
      <main className="w-full h-60">
  <div className="">
        <div className="flex items-center gap-3 bg-red-600">
          <Skull className="size-8  " />
          <h2 className="text-3xl font-black ">Game Over.</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mt-10 ml-5">
          {message}
        </p>
        <Button onClick={onReset} size="lg" className="mt-10 w-full bg-black hover:bg-black">
          Tentar de novo
        </Button>
     </div>
     </main>
    );
  }
  //retorna o dia seguinte se acertar
  return (
    <div>
      <h2 className=" flex align-center text-center text-2xl font-black text-primary ml-20"> Você acordou...Dia {nextDay}</h2>
 </div>
  );
}
//funçao disparada no final do dia 10
function WonView2({ onReset }: { onReset: () => void }) {
  const [step, setStep] = useState(0);

  const texts = [
  "",
  "Reiniciando sistema...",
  "Restabelecendo conexão...",
  "System success: Novo perfil cadastrado.",
  "",
  "voce conseguiu.",
  "As notificações finalmente pararam.",
  "Mas algumas perguntas continuam sem resposta.",
  "Talvez seja melhor não descobrir.",
  "Você sobreviveu.",
  "Isso deveria ser suficiente.",
  "...",
  "Adeus.",
  ""
];

  useEffect(() => {
  if (step < texts.length - 1) {
    const timer = setTimeout(() => {
      setStep((s) => s + 1);
    }, 2500);

    return () => clearTimeout(timer);
  }

  // Depois do último texto, aguarda 3 segundos e avança
  const timer = setTimeout(() => {
    onReset();
  }, 2000);

  return () => clearTimeout(timer);
}, [step]);

  return (
    <Card className="p-8 bg-black border-0 text-center">
      <div className="min-w-[300px] min-h-[250px] flex items-center justify-center">
        <p
          key={step}
          className="text-lg text-red-100 animate-in fade-in duration-1000"
        >
          {texts[step]}
        </p>
      </div>

    </Card>
  );
}

type Reply = {
  text: string;
  killerSays: string;
  next: number | "end";
};

type DialogueNode = {
  id: number;
  victimMessage: string;
  replies: Reply[];
};

const dialogue: DialogueNode[] = [
  {
    id: 0,
    victimMessage:
      "Oi... você ainda está aí? Acho que tem alguma coisa errada com esse aplicativo.",
    replies: [
      {
        text: "Que tipo de coisa?",
        killerSays: "Que tipo de coisa?",
        next: 1,
      },
      {
        text: "Eu estava esperando você.",
        killerSays: "Eu estava esperando você.",
        next: 2,
      },
    ],
  },
  {
    id: 1,
    victimMessage:
      "Meu perfil mudou sozinho. Tem fotos aqui que eu nunca coloquei... você também está vendo isso?",
    replies: [
      {
        text: "Talvez seja apenas um erro.",
        killerSays: "Erros não acontecem por acaso.",
        next: 3,
      },
      {
        text: "Eu sei o que está acontecendo.",
        killerSays: "Eu sei o que está acontecendo.",
        next: 3,
      },
    ],
  },
  {
    id: 2,
    victimMessage:
      "Espera... eu conheço esse nome. Como você sabe quem eu sou? A gente já se encontrou?",
    replies: [
      {
        text: "Você não se lembra de mim?",
        killerSays: "Você não se lembra de mim?",
        next: 3,
      },
      {
        text: "Agora é tarde demais.",
        killerSays: "Agora é tarde demais.",
        next: 3,
      },
    ],
  },
  {
    id: 3,
    victimMessage:
      "Tem alguém olhando para mim pela janela... Meu celular está recebendo notificações sem parar. Por favor, me diz que você também está vendo isso.",
    replies: [
      {
        text: "Eu estou te vendo. Não se preocupe.",
        killerSays: "Parabéns Agora você tambem faz parte da história 😈",
        next: "end",
      },
    ],
  },
];

type ChatMsg = {
  from: "victim" | "killer";
  text: string;
};

const victimProfile: DayProfile = {
  ...FINAL_PROFILE[0], // Felipe host
  hasAnomaly: false,
};

function WonView({ onContinue }: { onContinue: () => void }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [answered, setAnswered] = useState(false);
  const [showVictimProfile, setShowVictimProfile] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const [currentNodeId, setCurrentNodeId] = useState(0);
  const [history, setHistory] = useState<ChatMsg[]>([]);
  const [typing, setTyping] = useState(false);
  const [awaitingChoice, setAwaitingChoice] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentNode = dialogue.find(
    (n) => n.id === currentNodeId
  )!;

  // Música da ligação
  useEffect(() => {
    const audio = new Audio("/celular.mp3");
    audio.loop = true;
    audio.volume = 0.3;
    audio.play();

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // Quando o chat abre, a vítima envia a primeira mensagem
  useEffect(() => {
    if (!showChat) return;

    setTyping(true);
    setAwaitingChoice(false);

    const timer = setTimeout(() => {
      setHistory((h) => [
        ...h,
        { from: "victim", text: currentNode.victimMessage },
      ]);

      setTyping(false);
      setAwaitingChoice(true);
    }, 1400);

    return () => clearTimeout(timer);
  }, [showChat, currentNodeId]);

  function stopAudio() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }

  // Atender ligação
  function answerCall() {
    stopAudio();

    const speech = new Audio("/monstro.mp3");
    speech.volume = 1;

    audioRef.current = speech;

    speech.play();

    setAnswered(true);

    // Depois da fala, abre o perfil da vítima
    speech.onended = () => {
      setShowVictimProfile(true);
    };
  }

  // Escolha do perfil
  function handleVictimSwipe(dir: "match" | "reject") {
    if (dir === "reject") {
      stopAudio();
      onContinue();
      return;
    }

    // Somente após o match abre o chat
    setShowVictimProfile(false);
    setShowChat(true);
  }

  // Respostas do chat
  function chooseReply(reply: Reply) {
    setAwaitingChoice(false);
    setTyping(true);

    setTimeout(() => {
      setTyping(false);

      if (reply.killerSays) {
        setHistory((h) => [
          ...h,
          { from: "killer", text: reply.killerSays },
        ]);
      }

      if (reply.next === "end") {
        setFinished(true);
      } else {
        setTimeout(() => {
          setCurrentNodeId(reply.next as number);
        }, 900);
      }
    }, 1500);
  }

  return (
    <>
      {/* TELA DA LIGAÇÃO */}
      {!showVictimProfile && !showChat && (
        <Card className="p-8 bg-black border-0 text-center">
          <img
            className="mx-auto rounded-full"
            src="/monstro3.png"
            alt="Lucas"
            width={300}
            height={300}
          />

          <p className="mt-10 text-2xl text-red-100">
            Lucas is calling you.
          </p>

          {!answered ? (
            <div className="mt-20 flex justify-center gap-40">
              <PhoneOff
                onClick={() => {
                  stopAudio();
                  onContinue();
                }}
                className="cursor-pointer w-15 h-15 text-red-500 rounded-xl bg-red-500/30 p-2"
              />

              <Phone
                onClick={answerCall}
                className="cursor-pointer text-green-500 w-15 h-15 rounded-xl bg-green-500/30 p-2"
              />
            </div>
          ) : (
            <div className="mt-20 flex justify-center">
              <p className="text-red-400 animate-pulse">
                Conexão estabelecida...
              </p>
            </div>
          )}
        </Card>
      )}

      {/* PERFIL DA VÍTIMA */}
      {showVictimProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 animate-in fade-in duration-700">
          <div className="w-full max-w-md">
            <div className="text-center mb-4">
              <p className="text-xs tracking-[0.3em] text-red-500 uppercase">
                Arquivo encontrado
              </p>

              <h2 className="text-2xl font-black text-white">
                RECOMPENSA RESGATADA
              </h2>
            </div>

            <SwipeView
              profile={victimProfile}
              index={0}
              total={1}
              day={10}
              onBack={() => {}}
              onSwipe={handleVictimSwipe}
            />

            <p className="text-center text-xs text-red-400 mt-5 animate-pulse">
              ESSE CACHORRO VAI MORRE VIU
            </p>
          </div>
        </div>
      )}

      {/* CHAT - SÓ APÓS O MATCH */}
      {showChat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black via-red-950 to-black p-4">
          <div className="w-full max-w-md">

            <h1 className="text-4xl text-red-500 font-bold text-center">
              It's a Match <span>❤</span>
            </h1>

            <p className="text-center text-gray-300 mt-2">
              Você e {victimProfile.name} deram match...
            </p>

            <img
              src={victimProfile.photos[0]}
              alt={victimProfile.name}
              className="border-2 border-red-500/40 w-32 h-32 rounded-full mx-auto mt-5 object-cover"
            />

            {/* HISTÓRICO */}
            <div className="bg-white rounded-xl p-4 mt-6 min-h-[220px] max-h-[300px] overflow-y-auto flex flex-col gap-3">

              {history.map((m, i) =>
                m.from === "victim" ? (
                  <div key={i}>
                    <span className="text-xs text-gray-500">
                      {victimProfile.name}
                    </span>

                    <div className="bg-gray-200 rounded-xl p-2 w-fit max-w-[80%]">
                      <p className="text-black text-left">
                        {m.text}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div key={i} className="flex justify-end">
                    <div className="bg-red-600 rounded-xl p-2 max-w-[80%]">
                      <p className="text-white text-left">
                        {m.text}
                      </p>
                    </div>
                  </div>
                )
              )}

              {typing && (
                <p className="text-gray-500 text-left animate-pulse">
                  Digitando...
                </p>
              )}
            </div>

            {/* RESPOSTAS */}
            {awaitingChoice && !finished && (
              <div className="flex flex-col gap-2 mt-5">
                {currentNode.replies.map((r, i) => (
                  <Button
                    key={i}
                    className="text-black bg-white hover:bg-gray-200"
                    onClick={() => chooseReply(r)}
                  >
                    {r.text}
                  </Button>
                ))}
              </div>
            )}

            {/* FINAL DO CHAT */}
            {finished && (
              <Button
                className="mt-5 w-full bg-red-700 hover:bg-red-800 text-white font-bold"
                onClick={() => {
                  stopAudio();
                  onContinue();
                }}
              >
                Continuar 💀
              </Button>
            )}
          </div>
        </div>
      )}
    </>
  );
}