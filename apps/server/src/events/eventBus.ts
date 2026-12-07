import { EventEmitter } from 'node:events';
import type { SseEvent } from '@danga/shared';

export class AppEventBus {
  private readonly emitter = new EventEmitter();

  constructor() {
    this.emitter.setMaxListeners(100);
  }

  emit(event: SseEvent): void {
    this.emitter.emit('sse', event);
  }

  subscribe(listener: (event: SseEvent) => void): () => void {
    this.emitter.on('sse', listener);
    return () => {
      this.emitter.off('sse', listener);
    };
  }
}
