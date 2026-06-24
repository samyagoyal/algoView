import { create } from 'zustand';
import { ExecutionFrame } from '../../shared/types';

interface PlaybackStore {
    currentFrameIndex: number;
    speed: number;
    isPlaying: boolean;
    frames: ExecutionFrame[];
    
    // Actions
    setFrames: (frames: ExecutionFrame[]) => void;
    play: () => void;
    pause: () => void;
    nextFrame: () => void;
    prevFrame: () => void;
    jumpToFrame: (index: number) => void;
    setSpeed: (speed: number) => void;
    reset: () => void;
}

export const usePlaybackStore = create<PlaybackStore>((set, get) => ({
    currentFrameIndex: 0,
    speed: 1, // 1x normal speed, maybe 0.5x, 2x etc.
    isPlaying: false,
    frames: [],

    setFrames: (frames) => set({ frames, currentFrameIndex: 0, isPlaying: false }),
    
    play: () => {
        if (get().currentFrameIndex < get().frames.length - 1) {
            set({ isPlaying: true });
        }
    },
    
    pause: () => set({ isPlaying: false }),
    
    nextFrame: () => {
        const { currentFrameIndex, frames } = get();
        if (currentFrameIndex < frames.length - 1) {
            set({ currentFrameIndex: currentFrameIndex + 1 });
        } else {
            set({ isPlaying: false });
        }
    },
    
    prevFrame: () => {
        const { currentFrameIndex } = get();
        if (currentFrameIndex > 0) {
            set({ currentFrameIndex: currentFrameIndex - 1 });
        }
    },
    
    jumpToFrame: (index) => {
        const { frames } = get();
        if (index >= 0 && index < frames.length) {
            set({ currentFrameIndex: index });
        }
    },
    
    setSpeed: (speed) => set({ speed }),
    
    reset: () => set({ frames: [], currentFrameIndex: 0, isPlaying: false }),
}));
