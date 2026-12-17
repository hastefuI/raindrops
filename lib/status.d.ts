import type { EngineInterface, RenderElement, RenderInput } from 'claude-code';
import type { Line } from '../types';
import type { Session } from './breathing.js';

export declare const ACCENT: string;
export declare function bar(level: number, width: number): { fill: string; empty: string };
export declare function statusLine(session: Pick<Session, 'status' | 'state' | 'prepareLeft' | 'config'>): Line;
export declare function drawLine($: EngineInterface, e: RenderInput, line: Line): RenderElement;
