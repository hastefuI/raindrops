import type { EngineInterface, RenderElement, RenderInput } from 'claude-code';
import type { Rain } from '../types';

export declare function rainFrame(state: Rain, columns: number, rows?: number): string[];
export declare function drawRain(
  $: EngineInterface,
  e: RenderInput & { readonly props: { readonly bodyColumns: number } },
  state: Rain,
  rows?: number,
): RenderElement;
