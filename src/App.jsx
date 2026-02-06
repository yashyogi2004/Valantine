import React, { useState } from 'react'
import './App.css'
import song from './assets/Valantine.mp3';

const App = () => {
  const [responded, setResponded] = useState(false);
  const [yesClicked, setYesClicked] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [cuteMessage, setCuteMessage] = useState('');
  const [hearts, setHearts] = useState([]);

  const cuteMessages = [
    {
      text: "ye gulab lo maan jao  💕",
      emoji: "https://media.tenor.com/pdv5YIMB-hkAAAAm/cute.webp"
    },
    {
      text: "tumhare pair dabaunga 😘",
      emoji: "https://media.tenor.com/Ib3AhSUwhJMAAAAm/%E0%B9%80%E0%B8%AD%E0%B9%80%E0%B8%AD%E0%B9%89.webp"
      },
    {
      text: "Maane gi yaa pani dalu? 😒",
      emoji: "https://media.tenor.com/QQcnVjZBO9QAAAAm/mochi-cat-mischievous-cat.webp"
    },
    {
      text: "Maar padegi samjhi 😘 😍",
      emoji: "https://media.tenor.com/gOVl3OCca-oAAAAm/bubu-angry-bubu-and-dudu.webp"
    },
    {
      text: "dono paani puri khane chalenge? 😘",
      emoji: "https://media.tenor.com/ibbDUxFs2SwAAAAm/dudu-bubu-ride.webp"
    },
    {
      text: "Ab to maanne hi padega 😘",
      emoji: "https://media.tenor.com/DXs3gd7Ce0kAAAAm/bubu-dudu-sseeyall.webp"
    }
  ];

  const handleNoHover = (e) => {
    const button = e.currentTarget;
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 300;
    
    setNoButtonPos({ x: randomX, y: randomY });
    setCuteMessage(cuteMessages[Math.floor(Math.random() * cuteMessages.length)]);
  };

  const handleYesClick = () => {
    setYesClicked(true);
    setResponded(true);
    
    // Create falling hearts
    const newHearts = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
    }));
    setHearts(newHearts);
  };

  if (yesClicked) {
    return (
      <div className="h-screen w-screen bg-gradient-to-br from-rose-300 via-pink-300 to-red-300 flex items-center justify-center flex-col gap-6 overflow-hidden relative">
        {/* Celebration music */}
        <audio src={song} autoPlay loop />
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute text-5xl animate-pulse"
            style={{
              left: `${heart.left}%`,
              animation: `fall 3s linear ${heart.delay}s infinite`,
            }}
          >
            🌹
          </div>
        ))}
        
        <style>{`
          @keyframes fall {
            0% {
              top: -50px;
              opacity: 1;
            }
            100% {
              top: 100vh;
              opacity: 0;
            }
          }
          @keyframes bounce {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
          }
        `}</style>

        <div className="relative z-10 text-center">
          <h1 className="text-7xl font-bold text-rose-800 mb-6" style={{ fontFamily: 'Great Vibes, cursive' }}>
            ✨ YES! ✨
          </h1>
          <p className="text-4xl text-rose-700 mb-10" style={{ fontFamily: 'Playfair Display, serif' }}>
            You've made me the happiest
          </p>
          <div className="text-8xl mb-8 flex justify-center gap-4 ">
            <img src="https://media.tenor.com/DXs3gd7Ce0kAAAAm/bubu-dudu-sseeyall.webp" alt="dudu-bubu" className="animate-bounce w-20 h-20" />
          </div>
          <p className="text-3xl text-rose-700" style={{ fontFamily: 'Great Vibes, cursive' }}>
            Forever your Valentine 🌹
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-gradient-to-b from-rose-200 via-pink-200 to-rose-300 flex items-center justify-center flex-col gap-6 relative overflow-hidden">
      {/* Decorative roses and hearts */}
      <div className="absolute top-8 left-12 text-6xl animate-bounce">🌹</div>
      <div className="absolute top-16 right-16 text-7xl animate-bounce delay-100">💗</div>
      <div className="absolute bottom-24 left-16 text-6xl animate-bounce delay-200">🌹</div>
      <div className="absolute bottom-12 right-12 text-7xl animate-bounce delay-300">💕</div>
      <div className="absolute top-1/3 right-8 text-5xl opacity-50">✨</div>
      <div className="absolute bottom-1/3 left-8 text-5xl opacity-50">✨</div>

      <h1 className="text-6xl font-bold text-rose-600 drop-shadow-lg text-center" style={{ fontFamily: 'Great Vibes, cursive' }}>
        Will You Be My Valentine?
      </h1>
      
      <div className="p-10 flex bg-white/90 rounded-3xl shadow-2xl flex-col gap-6 items-center max-w-md backdrop-blur-md border-2 border-rose-300">
        <div className="text-center">
          <p className="text-2xl text-rose-700 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            A Special Question
          </p>
          <p className="text-rose-800 text-lg leading-relaxed">
            I know we haven't known each other for long, but I can't help but feel a strong connection between us. 
            <br /><br />
            I would love to get to know you better and see where this could go. 
            <br /><br />
            <span className="font-bold text-xl" style={{ fontFamily: 'Great Vibes, cursive' }}>Will you be my valentine?</span>
          </p>
        </div>

        {cuteMessage && (
          <div className="text-center text-rose-600 font-semibold text-xl flex-col animate-pulse" style={{ fontFamily: 'Dancing Script, cursive' }}>
             <h1>{cuteMessage.text}</h1>
            <img src={cuteMessage.emoji} alt="Cute Emoji" className="ml-2 w-16 h-16 inline-block" />
          </div>
        )}

        <div className="flex gap-6 mt-6">
          <button
            onClick={handleYesClick}
            className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white font-bold text-xl rounded-full hover:from-rose-500 hover:to-pink-500 transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl cursor-pointer active:scale-95 border-2 border-rose-300"
            style={{ fontFamily: 'Dancing Script, cursive' }}
          >
            Yes! 💕
          </button>

          <button
            onMouseEnter={handleNoHover}
            className="px-8 py-4 bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700 font-bold text-xl rounded-full transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-gray-300"
            style={{
              transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
              cursor: 'default',
              fontFamily: 'Dancing Script, cursive'
            }}
          >
            No 🥺
          </button>
        </div>

        <p className="text-sm text-rose-600 mt-4 italic">
          (Hint: The "No" button is very shy... 👉👈)
        </p>
      </div>

      <style>{`
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  )
}

export default App
