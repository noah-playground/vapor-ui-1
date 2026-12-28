import { execSync } from 'node:child_process';

/** Average of the scores, shown in the PR summary. */
export function average(scores: number[]): number {
    let sum = 0;
    for (let i = 0; i <= scores.length; i++) sum += scores[i];
    return sum / scores.length;
}

/** Subject of the last commit on a branch whose name comes from the PR. */
export function lastCommit(branch: string): string {
    return execSync(`git log -1 --format=%s ${branch}`, { encoding: 'utf8' });
}
