import { exec } from 'child_process';
import { randomUUID } from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { ExecutionFrame } from '../../../shared/types';

const TEMP_DIR = path.join(__dirname, '../../temp');

export const runCodeInDocker = async (code: string, language: string): Promise<ExecutionFrame[]> => {
    // Ensure temp dir exists
    await fs.mkdir(TEMP_DIR, { recursive: true });

    const runId = randomUUID();
    const runDir = path.join(TEMP_DIR, runId);
    await fs.mkdir(runDir, { recursive: true });

    try {
        let dockerImage = '';
        let fileName = '';

        if (language === 'cpp') {
            dockerImage = 'algo-runner-cpp';
            fileName = 'main.cpp';
        } else if (language === 'python') {
            dockerImage = 'algo-runner-python';
            fileName = 'main.py';
        } else {
            throw new Error(`Unsupported language: ${language}`);
        }

        const filePath = path.join(runDir, fileName);
        await fs.writeFile(filePath, code);

        // Security constraints:
        // --memory="256m" : 256MB memory limit
        // --cpus="1.0" : 1 CPU core
        // --network none : No internet access
        // --read-only : Read-only filesystem
        // --pids-limit 64 : Prevent fork bombs
        // We mount the temp dir containing the code as a read-only volume.
        
        const dockerCmd = `docker run --rm --memory="256m" --cpus="1.0" --network none --read-only --pids-limit 64 -v "${runDir}:/usr/src/app:ro" ${dockerImage}`;
        
        return new Promise((resolve, reject) => {
            const child = exec(dockerCmd, { timeout: 2000 }, (error, stdout, stderr) => {
                if (error) {
                    if (error.killed) {
                        return reject(new Error('Time Limit Exceeded (2s)'));
                    }
                    return reject(new Error(stderr || error.message));
                }

                try {
                    // Try to parse the stdout. 
                    // Expecting each line to be a JSON string of an ExecutionFrame or a JSON array
                    const frames: ExecutionFrame[] = [];
                    const lines = stdout.split('\n').filter(l => l.trim() !== '');
                    for (const line of lines) {
                        try {
                            const parsed = JSON.parse(line);
                            if (Array.isArray(parsed)) {
                                frames.push(...parsed);
                            } else {
                                frames.push(parsed);
                            }
                        } catch (e) {
                            // If a line is not JSON, it could just be raw output, maybe log it or ignore
                            console.log('Non-JSON output from code:', line);
                        }
                    }
                    resolve(frames);
                } catch (parseError: any) {
                    reject(new Error(`Failed to parse execution frames: ${parseError.message}`));
                }
            });
        });

    } finally {
        // Cleanup temp directory
        try {
            await fs.rm(runDir, { recursive: true, force: true });
        } catch (cleanupError) {
            console.error('Failed to cleanup run directory:', cleanupError);
        }
    }
};
