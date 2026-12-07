import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { DownloadJobDto, SseEvent } from '@danga/shared';

export function useEventStream(enabled: boolean): void {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!enabled) return;

    const es = new EventSource('/api/v1/events', { withCredentials: true });

    es.onmessage = (msg) => {
      try {
        const evt = JSON.parse(msg.data) as SseEvent;
        if (evt.type === 'job:progress') {
          queryClient.setQueryData<DownloadJobDto[]>(['queue'], (prev) => {
            if (!prev) return prev;
            return prev.map((j) =>
              j.id === evt.jobId
                ? {
                    ...j,
                    status: evt.status,
                    progress: evt.progress,
                    downloadedPages: evt.downloadedPages,
                    totalPages: evt.totalPages,
                    errorMessage: evt.errorMessage ?? j.errorMessage,
                  }
                : j,
            );
          });
          if (evt.status === 'completed' || evt.status === 'failed') {
            void queryClient.invalidateQueries({ queryKey: ['series'] });
            void queryClient.invalidateQueries({ queryKey: ['series-detail', evt.seriesId] });
            void queryClient.invalidateQueries({ queryKey: ['wanted'] });
            void queryClient.invalidateQueries({ queryKey: ['system-status'] });
          }
        } else if (evt.type === 'queue:updated') {
          void queryClient.invalidateQueries({ queryKey: ['queue'] });
          void queryClient.invalidateQueries({ queryKey: ['system-status'] });
        } else if (evt.type === 'chapter:updated') {
          void queryClient.invalidateQueries({ queryKey: ['series-detail', evt.seriesId] });
          void queryClient.invalidateQueries({ queryKey: ['wanted'] });
        } else if (evt.type === 'series:updated') {
          void queryClient.invalidateQueries({ queryKey: ['series'] });
          void queryClient.invalidateQueries({ queryKey: ['series-detail', evt.seriesId] });
        } else if (evt.type === 'activity:created') {
          void queryClient.invalidateQueries({ queryKey: ['activity'] });
        }
      } catch {
        // ignore keepalive or malformed event
      }
    };

    return () => {
      es.close();
    };
  }, [enabled, queryClient]);
}
