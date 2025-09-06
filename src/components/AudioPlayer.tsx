import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2 } from 'lucide-react';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [dataArray, setDataArray] = useState<Uint8Array | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        // Create audio context on first play
        if (!audioContext && audioRef.current) {
          const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const analyserNode = ctx.createAnalyser();
          const source = ctx.createMediaElementSource(audioRef.current);
          
          source.connect(analyserNode);
          analyserNode.connect(ctx.destination);
          
          analyserNode.fftSize = 256;
          const bufferLength = analyserNode.frequencyBinCount;
          const dataArr = new Uint8Array(bufferLength);
          
          setAudioContext(ctx);
          setAnalyser(analyserNode);
          setDataArray(dataArr);
        }
        
        await audioRef.current.play();
      }
    } catch (error) {
      console.log('Audio play failed:', error);
    }
  };

  // Handle audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  useEffect(() => {
    if (isPlaying && analyser && dataArray && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      const draw = () => {
        if (!ctx || !analyser || !dataArray) return;
        
        analyser.getByteFrequencyData(dataArray);
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const barWidth = (canvas.width / dataArray.length) * 2.5;
        let barHeight;
        let x = 0;
        
        for (let i = 0; i < dataArray.length; i++) {
          barHeight = (dataArray[i] / 255) * canvas.height * 0.8;
          
          const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
          gradient.addColorStop(0, `rgba(0, 212, 255, 0.8)`);
          gradient.addColorStop(1, `rgba(139, 92, 246, 0.8)`);
          
          ctx.fillStyle = gradient;
          ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
          
          x += barWidth + 1;
        }
        
        if (isPlaying) {
          requestAnimationFrame(draw);
        }
      };
      
      draw();
    }
  }, [isPlaying, analyser, dataArray]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 2.8 }}
      className="flex flex-col items-center space-y-4"
    >
      <audio ref={audioRef} loop preload="auto">
        <source src="/song.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      
      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={togglePlay}
          className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-white hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 relative z-10"
        >
          {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
        </motion.button>
        
        {isPlaying && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-500/20 animate-pulse"
          />
        )}
      </div>
      
      <canvas
        ref={canvasRef}
        width={200}
        height={60}
        className={`rounded-lg transition-opacity duration-300 ${isPlaying ? 'opacity-100' : 'opacity-30'}`}
        style={{ background: 'rgba(255, 255, 255, 0.05)' }}
      />
      
      <div className="flex items-center space-x-2 text-gray-400">
        <Volume2 size={16} />
        <span className="text-sm">Play My Vibe</span>
      </div>
    </motion.div>
  );
};

export default AudioPlayer;