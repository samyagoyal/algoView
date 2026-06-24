'use client';

import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { useTheme } from 'next-themes';

interface CodeEditorProps {
    code: string;
    onChange: (value: string | undefined) => void;
    language: string;
    readOnly?: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ code, onChange, language, readOnly = false }) => {
    const { theme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const isDarkMode = mounted ? (resolvedTheme === 'dark' || theme === 'dark') : true; // Default to dark during SSR

    return (
        <div className="h-full w-full bg-white dark:bg-slate-900 transition-colors duration-300 flex flex-col">
            <Editor
                height="100%"
                language={language}
                theme={isDarkMode ? "vs-dark" : "light"}
                value={code}
                onChange={onChange}
                options={{
                    readOnly: readOnly,
                    minimap: { enabled: false },
                    fontSize: 14,
                    padding: { top: 16 },
                    scrollBeyondLastLine: false,
                    smoothScrolling: true,
                    cursorBlinking: "smooth",
                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                }}
            />
        </div>
    );
};
