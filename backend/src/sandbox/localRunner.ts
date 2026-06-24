import { exec } from 'child_process';
import { randomUUID } from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { ExecutionFrame } from '../../../shared/types';

const TEMP_DIR = path.join(__dirname, '../../temp');

export const runCodeLocal = async (code: string, language: string, stdin?: string): Promise<{ frames: ExecutionFrame[], output: string }> => {
    await fs.mkdir(TEMP_DIR, { recursive: true });

    const runId = randomUUID();
    const runDir = path.join(TEMP_DIR, runId);
    await fs.mkdir(runDir, { recursive: true });

    try {
        let cmd = '';
        let fileName = '';

        const inputPath = path.join(runDir, 'input.txt');
        await fs.writeFile(inputPath, stdin || '');

        if (language === 'cpp') {
            fileName = 'main.cpp';
            const filePath = path.join(runDir, fileName);
            await fs.writeFile(filePath, code);
            // Compile and run C++, redirecting input.txt to stdin
            cmd = `g++ "${filePath}" -o "${path.join(runDir, 'main.exe')}" && "${path.join(runDir, 'main.exe')}" < "${inputPath}"`;
        } else if (language === 'javascript') {
            fileName = 'main.js';
            const filePath = path.join(runDir, fileName);
            await fs.writeFile(filePath, code);
            cmd = `node "${filePath}" < "${inputPath}"`;
        } else if (language === 'python') {
            fileName = 'main.py';
            const filePath = path.join(runDir, fileName);
            await fs.writeFile(filePath, code);
            cmd = `python "${filePath}" < "${inputPath}"`;
        } else {
            throw new Error(`Unsupported language: ${language}`);
        }

        return new Promise((resolve, reject) => {
            // Give it a 5 second timeout to prevent infinite loops from locking the backend
            exec(cmd, { timeout: 5000, cwd: runDir }, (error, stdout, stderr) => {
                if (error) {
                    if (error.killed) return reject(new Error('Time Limit Exceeded (5s)'));
                    return reject(new Error(stderr || error.message));
                }

                try {
                    const frames: ExecutionFrame[] = [];
                    const lines = stdout.split('\n').filter(l => l.trim() !== '');
                    for (const line of lines) {
                        try {
                            const parsed = JSON.parse(line);
                            if (Array.isArray(parsed)) frames.push(...parsed);
                            else frames.push(parsed);
                        } catch (e) {
                            console.log('Non-JSON stdout:', line);
                        }
                    }
                    resolve({ frames, output: stdout });
                } catch (parseError: any) {
                    reject(new Error(`Failed to parse frames: ${parseError.message}`));
                }
            });
        });

    } finally {
        try {
            await fs.rm(runDir, { recursive: true, force: true });
        } catch (cleanupError) {
            console.error('Failed to cleanup run directory:', cleanupError);
        }
    }
};
