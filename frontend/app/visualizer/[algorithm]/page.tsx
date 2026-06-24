'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrayVisualizer } from '../../../components/visualizers/array/ArrayVisualizer';
import { DPTableVisualizer } from '../../../components/visualizers/dp/DPTableVisualizer';
import { GraphVisualizer } from '../../../components/visualizers/graph/GraphVisualizer';
import { TreeVisualizer } from '../../../components/visualizers/tree/TreeVisualizer';
import { usePlaybackStore } from '../../../store/usePlaybackStore';
import { Moon, User, Activity } from 'lucide-react';
import { CodeEditor } from '../../../components/editor/CodeEditor';
import { ALGORITHM_TEMPLATES } from '../../../constants/algorithmTemplates';
import { Navbar } from '../../../components/Navbar';

const EXECUTE_API = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + '/api/execute' : 'http://localhost:3001/api/execute';

export default function VisualizerPage({ params }: { params: Promise<{ algorithm: string }> }) {
    const { algorithm } = React.use(params);
    const [isExecuting, setIsExecuting] = useState(false);
    
    // Default to 'custom' if the algorithm is unknown
    const template = ALGORITHM_TEMPLATES[algorithm] || ALGORITHM_TEMPLATES['custom'];
    
    const [customInput, setCustomInput] = useState('');
    const [customTarget, setCustomTarget] = useState('');
    const [customWeights, setCustomWeights] = useState(''); // Specifically for Knapsack
    const [code, setCode] = useState(template.defaultCode);
    const [output, setOutput] = useState('');
    
    // Reset code if the user navigates to a different algorithm
    useEffect(() => {
        setCode(template.defaultCode);
    }, [algorithm, template.defaultCode]);
    
    const { 
        frames, 
        currentFrameIndex, 
        setFrames, 
        isPlaying, 
        speed, 
        play, 
        pause, 
        nextFrame, 
        setSpeed,
        reset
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

    // Force clear frames on unmount or algorithm change
    useEffect(() => {
        return () => setFrames([]);
    }, [algorithm, setFrames]);

    const handleExecute = async () => {
        setIsExecuting(true);
        reset(); // Clear old frames
        try {
            const response = await fetch(EXECUTE_API, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code: code, language: 'cpp', algorithm: algorithm, customInput: customInput, customTarget: customTarget, customWeights: customWeights })
            });
            const data = await response.json();
            
            if (data.success) {
                setFrames(data.frames);
                if (data.output) setOutput(data.output);
                else setOutput("Execution complete. " + data.frames.length + " frames generated.");
            } else {
                console.error(data.error);
                setOutput("Execution failed:\n" + data.error);
            }
        } catch (err) {
            console.error(err);
            setOutput("Failed to connect to backend server.");
        } finally {
            setIsExecuting(false);
        }
    };

    const currentFrame = frames[currentFrameIndex];
    const isCustom = algorithm === 'custom';

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans flex flex-col relative transition-colors duration-300">
            
            {/* Background Bubbles */}
            <div className="bubbles-container opacity-50 dark:opacity-100">
                <div className="bubble"></div><div className="bubble"></div><div className="bubble"></div><div className="bubble"></div>
                <div className="bubble"></div><div className="bubble"></div><div className="bubble"></div><div className="bubble"></div>
            </div>

            {/* Top Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-8 relative z-10 flex flex-col xl:flex-row gap-8">
                
                {/* Left Column: Visualizer & Controls */}
                <div className="flex-1 flex flex-col gap-8 min-w-[50%]">
                    
                    <div className="flex justify-between items-end">
                        <div>
                            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2 drop-shadow-sm transition-colors">{template.name}</h1>
                            <p className="text-slate-600 dark:text-slate-400 transition-colors">
                                {isCustom ? 'Write your own custom C++ trace code!' : 'View the standard reference code & traces!'}
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-white/80 dark:bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                                <span className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-bold block transition-colors">Time Complexity</span>
                                <span className="text-emerald-600 dark:text-emerald-400 font-mono font-bold transition-colors">{template.timeComplexity}</span>
                            </div>
                            <div className="bg-white/80 dark:bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                                <span className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-bold block transition-colors">Space Complexity</span>
                                <span className="text-blue-600 dark:text-blue-400 font-mono font-bold transition-colors">{template.spaceComplexity}</span>
                            </div>
                        </div>
                    </div>

                    {/* Visualization Engine Card */}
                    <div className="bg-white/80 dark:bg-slate-800/60 backdrop-blur-md rounded-xl shadow-lg border border-slate-200 dark:border-white/5 flex flex-col overflow-hidden min-h-[400px] transition-colors duration-300">
                        <div className="px-6 py-4 font-bold text-lg text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/40 flex justify-between items-center transition-colors">
                            <span>Visualization Window</span>
                            <span className="text-xs font-mono bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded text-slate-600 dark:text-slate-400 transition-colors">
                                Frame: {frames.length > 0 ? currentFrameIndex + 1 : 0} / {frames.length}
                            </span>
                        </div>
                        <div className="flex-1 p-8 flex items-center justify-center relative">
                            {currentFrame ? (
                                <div className="h-full w-full flex items-center justify-center">
                                    {currentFrame.arrays && currentFrame.arrays.length > 0 && (
                                        <ArrayVisualizer arrays={currentFrame.arrays} pointers={currentFrame.pointers || []} />
                                    )}
                                    {currentFrame.dpTable && (
                                        <DPTableVisualizer dpState={currentFrame.dpTable} />
                                    )}
                                    {currentFrame.graph && (
                                        <GraphVisualizer graph={currentFrame.graph} />
                                    )}
                                    {currentFrame.tree && (
                                        <TreeVisualizer tree={currentFrame.tree} />
                                    )}
                                </div>
                            ) : (
                                <div className="text-slate-400 dark:text-slate-500 font-medium transition-colors">
                                    Execute code to start visualizing
                                </div>
                            )}
                            
                            {/* Message Overlay */}
                            {currentFrame && currentFrame.message && (
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-800/90 dark:bg-slate-900/90 text-white px-6 py-3 rounded-full font-bold shadow-2xl border border-slate-600 dark:border-white/10 text-center z-50 transition-all min-w-[300px]">
                                    {currentFrame.message}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Control Card */}
                    <div className="bg-white/80 dark:bg-slate-800/60 backdrop-blur-md rounded-xl shadow-lg border border-slate-200 dark:border-white/5 p-6 flex flex-col gap-4 transition-colors duration-300">
                        
                        {/* Custom Input Override */}
                        {!isCustom && (
                            <div className="flex flex-col gap-3 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700 shadow-inner transition-colors">
                                <div className="flex items-center gap-4">
                                    <span className="text-slate-700 dark:text-slate-300 font-semibold whitespace-nowrap text-sm min-w-[80px] transition-colors">
                                        {algorithm === 'knapsack' ? 'Values Array:' : 
                                         algorithm === 'dijkstra' ? 'Edges (A-B:W):' :
                                         (algorithm.toLowerCase().includes('fs') ? 'Edges (A-B, B-C):' : 'Data Array:')}
                                    </span>
                                    <input 
                                        type="text" 
                                        value={customInput}
                                        onChange={(e) => setCustomInput(e.target.value)}
                                        placeholder={
                                            algorithm === 'dijkstra' ? "e.g. A-B:4, B-C:2 (Leave blank for random)" :
                                            algorithm.toLowerCase().includes('fs') ? "e.g. A-B, A-C (Leave blank for random)" : 
                                            "e.g. 5, 2, 9, 1, 6 (Leave blank for random)"
                                        }
                                        className="flex-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors shadow-sm"
                                    />
                                </div>
                                {algorithm === 'knapsack' && (
                                    <div className="flex items-center gap-4">
                                        <span className="text-slate-700 dark:text-slate-300 font-semibold whitespace-nowrap text-sm min-w-[80px] transition-colors">Weights Array:</span>
                                        <input 
                                            type="text" 
                                            value={customWeights}
                                            onChange={(e) => setCustomWeights(e.target.value)}
                                            placeholder="e.g. 1, 2, 3 (Leave blank for random)"
                                            className="flex-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors shadow-sm"
                                        />
                                    </div>
                                )}
                                {(algorithm.toLowerCase().includes('search') || algorithm.toLowerCase().includes('fs') || algorithm === 'knapsack' || algorithm === 'dijkstra') && (
                                    <div className="flex items-center gap-4">
                                        <span className="text-slate-700 dark:text-slate-300 font-semibold whitespace-nowrap text-sm min-w-[80px] transition-colors">
                                            {algorithm === 'knapsack' ? 'Capacity:' : 
                                             (algorithm.toLowerCase().includes('fs') || algorithm === 'dijkstra' ? 'Start Node:' : 'Target:')}
                                        </span>
                                        <input 
                                            type="text" 
                                            value={customTarget}
                                            onChange={(e) => setCustomTarget(e.target.value)}
                                            placeholder={
                                                algorithm === 'knapsack' ? "Max capacity" : 
                                                (algorithm.toLowerCase().includes('fs') || algorithm === 'dijkstra' ? "e.g. A (Leave blank for default)" : "Number to search for")
                                            }
                                            className="flex-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors shadow-sm"
                                        />
                                    </div>
                                )}
                                <div className="flex justify-end mt-1">
                                    <button 
                                        onClick={() => { setCustomInput(''); setCustomTarget(''); setCustomWeights(''); }}
                                        className="bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-white px-4 py-2 rounded text-sm transition-colors font-semibold"
                                    >
                                        Clear Inputs & Randomize
                                    </button>
                                </div>
                            </div>
                        )}
                        
                        {/* Custom Sandbox Stdin Override */}
                        {isCustom && (
                            <div className="flex flex-col gap-2 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700 shadow-inner transition-colors">
                                <span className="text-slate-700 dark:text-slate-300 font-semibold whitespace-nowrap text-sm transition-colors">Standard Input (stdin):</span>
                                <textarea 
                                    value={customInput}
                                    onChange={(e) => setCustomInput(e.target.value)}
                                    placeholder="Enter any input your code expects via cin / scanf / standard input here..."
                                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors resize-y min-h-[80px] shadow-sm"
                                />
                                <div className="text-xs text-slate-500 text-right transition-colors">
                                    This input will be piped directly into your executable's standard input.
                                </div>
                            </div>
                        )}

                        {/* Top Row: Execute and Play */}
                        <div className="flex gap-4">
                            <button 
                                onClick={handleExecute}
                                disabled={isExecuting}
                                className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-lg py-3 rounded-lg transition-all shadow-md flex items-center justify-center gap-2"
                            >
                                {isExecuting ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        {isCustom ? 'Compiling & Executing...' : 'Generating Trace...'}
                                    </>
                                ) : (isCustom ? 'Compile & Execute Trace' : (customInput ? 'Visualize Custom Input' : 'Generate Random & Visualize'))}
                            </button>
                            <button 
                                onClick={isPlaying ? pause : play} 
                                disabled={frames.length === 0 || currentFrameIndex === frames.length - 1}
                                className={`flex-1 font-bold text-lg py-3 rounded-lg transition-all shadow-md flex items-center justify-center gap-2 ${
                                    isPlaying ? 'bg-orange-500 hover:bg-orange-400 text-white' : 'bg-emerald-500 hover:bg-emerald-400 text-white'
                                } disabled:opacity-50`}
                            >
                                {isPlaying ? 'Pause' : (currentFrameIndex > 0 ? 'Resume Visualization' : 'Start Visualization...')}
                            </button>
                            <button onClick={reset} className="bg-red-500/80 hover:bg-red-500 text-white font-semibold px-8 py-2 rounded-lg transition-colors shadow-md">
                                Reset
                            </button>
                        </div>

                        {/* Speed Slider */}
                        <div className="flex items-center gap-4 mt-2">
                            <span className="text-slate-700 dark:text-slate-300 font-medium transition-colors">Speed:</span>
                            <input 
                                type="range" 
                                min="0.5" 
                                max="5" 
                                step="0.5" 
                                value={speed}
                                onChange={(e) => setSpeed(Number(e.target.value))}
                                className="w-48 accent-blue-500"
                            />
                            <span className="text-slate-700 dark:text-slate-300 font-medium transition-colors">{speed}x</span>
                        </div>

                        {/* Variables Box */}
                        <div className="flex flex-wrap gap-4 mt-2">
                            {frames[currentFrameIndex]?.variables && Object.keys(frames[currentFrameIndex].variables!).length > 0 ? (
                                Object.entries(frames[currentFrameIndex].variables!).map(([key, val]) => (
                                    <div key={key} className="flex-1 min-w-[120px] bg-slate-100 dark:bg-slate-900/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700 shadow-inner transition-colors">
                                        <div className="text-slate-500 dark:text-slate-400 font-medium text-xs uppercase tracking-wider transition-colors">{key}</div>
                                        <div className="text-slate-800 dark:text-white font-bold text-2xl mt-1 font-mono truncate transition-colors">{
                                            Array.isArray(val) ? `[${val.join(', ')}]` : String(val)
                                        }</div>
                                    </div>
                                ))
                            ) : (
                                <div className="flex-1 bg-slate-100 dark:bg-slate-900/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700 flex items-center justify-center min-h-[80px] transition-colors">
                                    <div className="text-slate-500 font-medium text-sm transition-colors">No variables tracked in this frame</div>
                                </div>
                            )}
                        </div>
                    </div>

                </div>

                {/* Right Column: Code Editor & Console */}
                <div className="flex-1 flex flex-col gap-4 min-w-[50%] max-w-[50%] h-[calc(100vh-140px)]">
                    
                    {/* Interactive Editor Card */}
                    <div className="bg-white/80 dark:bg-slate-800/60 backdrop-blur-md rounded-xl shadow-lg border border-slate-200 dark:border-white/5 flex flex-col overflow-hidden flex-1 transition-colors duration-300">
                        <div className="px-6 py-3 font-bold text-lg text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/40 flex justify-between items-center shrink-0 transition-colors">
                            <span>{isCustom ? 'Interactive Sandbox' : 'Standard Implementation'}</span>
                            <span className="bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 px-3 py-1 rounded-md text-xs font-bold transition-colors">C++ 17</span>
                        </div>
                        <div className="flex-1 relative">
                            <CodeEditor 
                                code={code}
                                language="cpp"
                                onChange={(value) => setCode(value || '')}
                                readOnly={!isCustom}
                            />
                        </div>
                    </div>

                    {/* Console Output Card */}
                    <div className="bg-slate-100/90 dark:bg-slate-900/90 backdrop-blur-md rounded-xl shadow-lg border border-slate-300 dark:border-slate-700 flex flex-col overflow-hidden shrink-0 min-h-[150px] max-h-[300px] transition-colors duration-300">
                        <div className="px-4 py-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400 border-b border-slate-300 dark:border-slate-800 bg-slate-200/50 dark:bg-black/40 transition-colors">
                            Compiler Output / Console
                        </div>
                        <div className="p-4 overflow-auto font-mono text-sm text-slate-800 dark:text-slate-300 transition-colors">
                            {output ? (
                                <pre className="whitespace-pre-wrap">{output}</pre>
                            ) : (
                                <span className="text-slate-500 dark:text-slate-600 italic transition-colors">Hit 'Execute' to compile code...</span>
                            )}
                        </div>
                    </div>

                </div>

            </main>
        </div>
    );
}
