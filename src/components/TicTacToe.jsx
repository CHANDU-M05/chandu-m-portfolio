import { useState } from 'react';

const randMsg = (arr) => arr[Math.floor(Math.random() * arr.length)];

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [gameOver, setGameOver] = useState(false);
  const [scores, setScores] = useState({ X: 0, O: 0, D: 0 });
  const [winningLine, setWinningLine] = useState([]);
  const [statusMessage, setStatusMessage] = useState('Your move. No pressure.');

  const messages = {
    yourTurn: [
      'Your move. No pressure.',
      'Go on, I dare you.',
      'Waiting on your input.',
      'Bold strategy incoming?',
      'The board is yours.',
    ],
    botThink: [
      'Hmm, recalculating path matrix...',
      'Minimax optimization in progress...',
      'Scanning state spaces...',
      'Evaluating board weights...',
    ],
    youWin: [
      'Okay you are good. Hire-worthy reaction time!',
      'You beat my bot! That takes talent (or luck).',
      'GG! Now imagine what I could build for your team.',
    ],
    botWin: [
      'My bot says thanks for the score.',
      'Better luck next round! The bot remains undefeated.',
      'Algorithm wins. A rite of passage.',
    ],
    draw: [
      'Stalemate! Balanced state achieved.',
      'A draw! We are evenly matched. Let us collaborate.',
      'Tied! This calls for a rematch.',
    ],
  };

  const WINS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6],             // diagonals
  ];

  const checkWin = (b, p) => {
    for (const w of WINS) {
      if (w.every((i) => b[i] === p)) return w;
    }
    return null;
  };

  const minimax = (tempBoard, depth, isMax) => {
    const scoreO = checkWin(tempBoard, 'O');
    const scoreX = checkWin(tempBoard, 'X');

    if (scoreO) return 10 - depth;
    if (scoreX) return depth - 10;
    if (!tempBoard.includes(null)) return 0;

    if (isMax) {
      let best = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (!tempBoard[i]) {
          tempBoard[i] = 'O';
          best = Math.max(best, minimax(tempBoard, depth + 1, false));
          tempBoard[i] = null;
        }
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < 9; i++) {
        if (!tempBoard[i]) {
          tempBoard[i] = 'X';
          best = Math.min(best, minimax(tempBoard, depth + 1, true));
          tempBoard[i] = null;
        }
      }
      return best;
    }
  };

  const botMove = (currentBoard) => {
    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {
      if (!currentBoard[i]) {
        currentBoard[i] = 'O';
        const score = minimax(currentBoard, 0, false);
        currentBoard[i] = null;

        if (score > bestScore) {
          bestScore = score;
          bestMove = i;
        }
      }
    }

    if (bestMove !== -1) {
      const nextBoard = [...currentBoard];
      nextBoard[bestMove] = 'O';
      
      const win = checkWin(nextBoard, 'O');
      if (win) {
        setBoard(nextBoard);
        setWinningLine(win);
        setGameOver(true);
        setScores((prev) => ({ ...prev, O: prev.O + 1 }));
        setStatusMessage(randMsg(messages.botWin));
      } else if (!nextBoard.includes(null)) {
        setBoard(nextBoard);
        setGameOver(true);
        setScores((prev) => ({ ...prev, D: prev.D + 1 }));
        setStatusMessage(randMsg(messages.draw));
      } else {
        setBoard(nextBoard);
        setStatusMessage(randMsg(messages.yourTurn));
      }
    }
  };

  const handleCellClick = (i) => {
    if (board[i] || gameOver) return;

    const nextBoard = [...board];
    nextBoard[i] = 'X';

    const win = checkWin(nextBoard, 'X');
    if (win) {
      setBoard(nextBoard);
      setWinningLine(win);
      setGameOver(true);
      setScores((prev) => ({ ...prev, X: prev.X + 1 }));
      setStatusMessage(randMsg(messages.youWin));
    } else if (!nextBoard.includes(null)) {
      setBoard(nextBoard);
      setGameOver(true);
      setScores((prev) => ({ ...prev, D: prev.D + 1 }));
      setStatusMessage(randMsg(messages.draw));
    } else {
      setBoard(nextBoard);
      setStatusMessage(randMsg(messages.botThink));
      
      // Delay bot move slightly for dynamic feel
      setTimeout(() => {
        botMove(nextBoard);
      }, 450);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinningLine([]);
    setGameOver(false);
    setStatusMessage('Your move. Show me what you got.');
  };

  return (
    <section id="play" className="bg-bgPrimary py-32 px-6 md:px-12 w-full relative overflow-hidden border-t border-borderSubtle transition-colors duration-500">
      {/* Ambient Glowing Blobs for Depth */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-primary rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-blob pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-secondary rounded-full mix-blend-screen filter blur-[100px] opacity-10 animate-blob animation-delay-2000 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-[#FF4D6A] font-mono text-xs uppercase tracking-[0.2em] mb-4 text-center" data-aos="fade-up">
          09 · PLAY
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-textPrimary tracking-tighter leading-[1.05] relative z-10 text-center mb-16 transition-colors duration-500" data-aos="fade-up" data-aos-delay="50">
          Beat My Bot.
        </h2>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          <div className="bg-bgSurface/50 backdrop-blur-md border border-borderSubtle rounded-3xl p-6 md:p-8 shadow-2xl relative z-10 grid grid-cols-3 grid-rows-3 gap-3 w-[270px] h-[270px] sm:w-[330px] sm:h-[330px] transition-colors duration-500" data-aos="fade-right">
            {board.map((cell, i) => {
              const isWinningCell = winningLine.includes(i);
              return (
                <button
                  key={i}
                  onClick={() => handleCellClick(i)}
                  disabled={cell !== null || gameOver}
                  className={`w-full h-full rounded-xl text-3xl sm:text-4xl font-black transition-all duration-300 flex items-center justify-center select-none cursor-pointer ${
                    isWinningCell 
                      ? 'bg-primary/25 border-primary text-[#FF4D6A] shadow-[inset_0_0_20px_rgba(255,42,42,0.4)]' 
                      : cell === 'X' 
                        ? 'bg-bgPrimary border border-primary/40 text-textPrimary' 
                        : cell === 'O'
                          ? 'bg-bgPrimary border border-primary/40 text-[#FF4D6A]'
                          : 'bg-bgPrimary border border-white/15 hover:border-primary/50 text-transparent cursor-pointer'
                  }`}
                >
                  {cell}
                </button>
              );
            })}
          </div>

          <div className="flex-1 w-full max-w-[320px] bg-bgSurface/50 backdrop-blur-md border border-borderSubtle rounded-3xl p-8 shadow-2xl transition-colors duration-500" data-aos="fade-left">
            <div className="text-[#FF4D6A] font-mono text-sm uppercase tracking-wider min-h-[48px] border-b border-borderSubtle pb-4 mb-6 transition-colors duration-500">
              {statusMessage}
            </div>

            <div className="space-y-4 font-mono text-xs mb-8">
              <div className="flex justify-between items-center border-b border-borderSubtle pb-3 transition-colors duration-500">
                <span className="text-textSecondary">YOU (X)</span>
                <span className="text-primary font-extrabold text-sm">{scores.X}</span>
              </div>
              <div className="flex justify-between items-center border-b border-borderSubtle pb-3 transition-colors duration-500">
                <span className="text-textSecondary">CHANDU&apos;S BOT (O)</span>
                <span className="text-textPrimary font-extrabold text-sm">{scores.O}</span>
              </div>
              <div className="flex justify-between items-center pb-1">
                <span className="text-textSecondary uppercase tracking-widest text-xs">DRAWS</span>
                <span className="text-textSecondary font-extrabold text-sm">{scores.D}</span>
              </div>
            </div>

            <button
              onClick={resetGame}
              className="inline-block border border-borderSubtle rounded-full px-6 py-3 text-xs font-bold text-textSecondary hover:text-textPrimary transition-all shadow-sm backdrop-blur-md bg-bgPrimary uppercase tracking-widest w-full cursor-pointer hover:bg-textPrimary/10 transition-colors duration-500"
            >
              Reset Game
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TicTacToe;
