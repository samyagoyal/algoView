'use client';

import React from 'react';
import { TreeState, ArrayState } from '../../../../shared/types';
import { TreeVisualizer } from '../tree/TreeVisualizer';
import { ArrayVisualizer } from '../array/ArrayVisualizer';

interface SegmentTreeVisualizerProps {
    tree: TreeState;
    baseArray?: ArrayState;
}

export const SegmentTreeVisualizer: React.FC<SegmentTreeVisualizerProps> = ({ tree, baseArray }) => {
    return (
        <div className="flex flex-col w-full h-full gap-4">
            <div className="flex-1 min-h-0">
                <TreeVisualizer tree={tree} />
            </div>
            {baseArray && (
                <div className="h-[150px] shrink-0">
                    <ArrayVisualizer arrays={[baseArray]} pointers={[]} />
                </div>
            )}
        </div>
    );
};
