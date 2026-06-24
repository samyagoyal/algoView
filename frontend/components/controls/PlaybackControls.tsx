'use client';

import React, { useEffect } from 'react';
import { usePlaybackStore } from '../../store/usePlaybackStore';
import { Play, Pause } from 'lucide-react';

export const PlaybackControls = () => {
    const { 
        currentFrameIndex, 
        frames, 
        isPlaying, 
        speed, 
        play, 
        pause, 
        nextFrame, 
        prevFrame, 
        setSpeed 
    } = usePlaybackStore();

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isPlaying && currentFrameIndex < frames.length - 1) {
            interval = setInterval(() => {
                nextFrame();
            }, 1000 / speed);
        } else if (isPlaying && currentFrameIndex >= frames.length - 1) {
            pause();
        }
        return () => clearInterval(interval);
    }, [isPlaying, currentFrameIndex, frames.length, speed, nextFrame, pause]);

    return (
        <div className="flex flex-col gap-4">
            {/* The main green Play/Pause button that mirrors the "Sorting..." button in reference */}
            <button 
                onClick={isPlaying ? pause : play} 
                disabled={frames.length === 0 || currentFrameIndex === frames.length - 1}
                className={`w-full font-semibold py-3 rounded-md transition-colors shadow-sm flex items-center justify-center gap-2 ${
                    isPlaying ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-[#4ade80] hover:bg-[#22c55e] text-white'
                } disabled:opacity-50`}
            >
                {isPlaying ? <><Pause size={18} /> Pausing...</> : <><Play size={18} fill="currentColor" /> Play Visualization</>}
            </button>

            {/* Speed Slider */}
            <div className="flex items-center gap-4 text-gray-700">
                <span className="font-medium text-sm">Speed:</span>
                <input 
                    type="range" 
                    min="0.5" 
                    max="3" 
                    step="0.5" 
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                    className="w-48 accent-gray-400"
                />
                <span className="text-sm">{speed}x</span>
            </div>

            {/* Stat Boxes */}
            <div className="flex gap-4">
                {frames[currentFrameIndex]?.variables && Object.entries(frames[currentFrameIndex].variables!).map(([key, val]) => (
                    <div key={key} className="flex-1 bg-gray-100 rounded-md p-4">
                        <div className="text-gray-800 text-sm font-medium">{key}:</div>
                        <div className="text-black text-2xl mt-1">{String(val)}</div>
                    </div>
                ))}
                
                {/* Fallback empty boxes if no variables */}
                {(!frames[currentFrameIndex]?.variables || Object.keys(frames[currentFrameIndex].variables!).length === 0) && (
                    <>
                        <div className="flex-1 bg-gray-100 rounded-md p-4">
                            <div className="text-gray-800 text-sm font-medium">Comparisons:</div>
                            <div className="text-black text-2xl mt-1">0</div>
                        </div>
                        <div className="flex-1 bg-gray-100 rounded-md p-4">
                            <div className="text-gray-800 text-sm font-medium">Swaps:</div>
                            <div className="text-black text-2xl mt-1">0</div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
