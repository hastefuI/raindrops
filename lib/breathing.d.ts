export type Phase = {
  readonly name: string;
  readonly label: string;
};

export type Routine = {
  readonly count: number;
  readonly rounds: number;
  readonly totalMs: number;
};

export type Status = 'ready' | 'prepare' | 'running' | 'done' | 'stopped' | 'interrupted';

export type Action = 'start' | 'stop' | 'exit';

export type BreathState = {
  done: boolean;
  elapsedMs: number;
  phaseIndex: number;
  phase: Phase;
  progress: number;
  secLeft: number;
  round: number;
  roundsCompleted: number;
  fill: number;
};

export declare const PHASES: readonly Phase[];
export declare const PREPARE_MS: number;
export declare const MAX_GAP_MS: number;
export declare const ROUTINE: Routine;

export declare function isActive(status: Status): status is 'prepare' | 'running';
export declare function level(phaseIndex: number, progress: number): number;
export declare function parseAction(text?: string): Action;
export declare function stateAt(elapsedMs: number, config?: Routine): BreathState;

export declare class Session {
  config: Routine;
  status: Status;
  state: BreathState;
  prepareLeft: number;
  startedAt: number;
  previous: number;
  start(now: number): void;
  tick(now: number): void;
  stop(): void;
}
