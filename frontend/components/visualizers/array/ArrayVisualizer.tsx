'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrayState, PointerState } from '../../../../shared/types';

interface ArrayVisualizerProps {
    arrays: ArrayState[];
    pointers: PointerState[];
}

export const ArrayVisualizer: React.FC<ArrayVisualizerProps> = ({ arrays, pointers }) => {
    return (
        <div className="flex flex-col gap-12 p-8 w-full h-full justify-center items-center overflow-auto bg-transparent">
            <AnimatePresence mode="popLayout">
                {arrays.map((array) => {
                    // Find pointers that target this array
                    const arrayPointers = pointers.filter(p => p.targetId === array.id);
                    
                    return (
                        <motion.div 
                            key={array.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="flex flex-col items-center gap-4"
                        >
                            <div className="flex gap-2">
                                {array.values.map((val, idx) => {
                                    // Determine styling based on highlights/colors
                                    let bgColor = 'bg-slate-200 dark:bg-slate-700/80';
                                    let textColor = 'text-slate-800 dark:text-white';
                                    let borderColor = 'border-slate-300 dark:border-slate-600/50';
                                    
                                    if (array.colors && array.colors[idx]) {
                                        textColor = 'text-white'; // Colors usually need white text
                                        if (array.colors[idx] === 'orange') {
                                            bgColor = 'bg-orange-500 dark:bg-orange-500/80';
                                            borderColor = 'border-orange-600 dark:border-orange-500';
                                        } else if (array.colors[idx] === 'green') {
                                            bgColor = 'bg-emerald-500 dark:bg-emerald-500/80';
                                            borderColor = 'border-emerald-600 dark:border-emerald-500';
                                        } else if (array.colors[idx] === 'red') {
                                            bgColor = 'bg-red-500 dark:bg-red-500/80';
                                            borderColor = 'border-red-600 dark:border-red-500';
                                        } else {
                                            bgColor = `bg-${array.colors[idx]}-500 dark:bg-${array.colors[idx]}-500/80`;
                                            borderColor = `border-${array.colors[idx]}-600 dark:border-${array.colors[idx]}-500`;
                                        }
                                    } else if (array.highlights?.includes(idx)) {
                                        textColor = 'text-white';
                                        bgColor = 'bg-blue-500 dark:bg-blue-500/80'; 
                                        borderColor = 'border-blue-600 dark:border-blue-400';
                                    }

                                    // Pointers at this index
                                    const idxPointers = arrayPointers.filter(p => p.index === idx);

                                    return (
                                        <div key={`${array.id}-idx-${idx}`} className="flex flex-col items-center gap-2 mx-1">
                                            {/* Array Element Box */}
                                            <motion.div 
                                                layout
                                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                                className={`w-14 h-14 flex items-center justify-center text-xl font-bold rounded-xl shadow-lg border backdrop-blur-sm transition-colors duration-300 ${bgColor} ${borderColor} ${textColor}`}
                                            >
                                                {val}
                                            </motion.div>

                                            {/* Pointers below the array element */}
                                            <div className="h-6 flex items-start gap-1">
                                                {idxPointers.map((p, i) => (
                                                    <motion.div 
                                                        key={`ptr-${p.id}`}
                                                        layoutId={`ptr-layout-${p.id}`}
                                                        className="text-sm font-bold text-slate-600 dark:text-slate-300 drop-shadow-md transition-colors"
                                                    >
                                                        {p.label}
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
    );
};
