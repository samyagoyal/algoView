'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DPState } from '../../../../shared/types';

interface DPTableVisualizerProps {
    dpState: DPState;
}

export const DPTableVisualizer: React.FC<DPTableVisualizerProps> = ({ dpState }) => {
    const { table, rowLabels, colLabels, highlights, colors } = dpState;

    return (
        <div className="flex flex-col gap-4 p-8 w-full h-full justify-center items-center overflow-auto bg-transparent rounded-lg">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="overflow-hidden border border-slate-300 dark:border-gray-600 rounded-lg shadow-xl transition-colors duration-300"
            >
                <table className="border-collapse bg-white dark:bg-gray-800 text-center font-mono text-sm transition-colors duration-300">
                    {/* Column Labels */}
                    {colLabels && (
                        <thead>
                            <tr>
                                {rowLabels && <th className="p-3 border border-slate-300 dark:border-gray-700 bg-slate-100 dark:bg-gray-900 text-slate-500 dark:text-gray-400 transition-colors"></th>}
                                {colLabels.map((col, cIdx) => (
                                    <th key={`col-${cIdx}`} className="p-3 border border-slate-300 dark:border-gray-700 bg-slate-100 dark:bg-gray-900 text-blue-600 dark:text-blue-400 font-bold min-w-[3rem] transition-colors">
                                        {col}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                    )}
                    <tbody>
                        {table.map((row, rIdx) => (
                            <tr key={`row-${rIdx}`}>
                                {/* Row Label */}
                                {rowLabels && (
                                    <th className="p-3 border border-slate-300 dark:border-gray-700 bg-slate-100 dark:bg-gray-900 text-blue-600 dark:text-blue-400 font-bold min-w-[3rem] transition-colors">
                                        {rowLabels[rIdx]}
                                    </th>
                                )}
                                
                                {/* Data Cells */}
                                {row.map((cell, cIdx) => {
                                    const isHighlighted = highlights?.some(h => h.row === rIdx && h.col === cIdx);
                                    const customColor = colors?.[`${rIdx},${cIdx}`];
                                    
                                    let cellBg = 'bg-white dark:bg-gray-800';
                                    let textColor = 'text-slate-800 dark:text-gray-200';
                                    
                                    if (customColor) {
                                        cellBg = `bg-${customColor}-200 dark:bg-${customColor}-600/30`;
                                    } else if (isHighlighted) {
                                        cellBg = 'bg-orange-200 dark:bg-orange-600/30';
                                        textColor = 'text-slate-900 dark:text-white font-bold';
                                    }

                                    return (
                                        <motion.td 
                                            key={`cell-${rIdx}-${cIdx}`}
                                            layout
                                            className={`p-3 border border-slate-300 dark:border-gray-700 transition-colors duration-300 ${cellBg} ${textColor} min-w-[3rem] h-[3rem]`}
                                        >
                                            {cell}
                                        </motion.td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>
        </div>
    );
};
