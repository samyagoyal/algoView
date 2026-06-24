'use client';

import React from 'react';
import { TreeState } from '../../../../shared/types';
import { TreeVisualizer } from '../tree/TreeVisualizer';

interface TrieVisualizerProps {
    trie: TreeState;
}

export const TrieVisualizer: React.FC<TrieVisualizerProps> = ({ trie }) => {
    return (
        <div className="flex flex-col w-full h-full">
            {/* Tries are generally just rendered as trees where edge labels matter or node labels are characters */}
            <TreeVisualizer tree={trie} />
        </div>
    );
};
