import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  ImageDown,
  Maximize2,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DrawingProject, MusicMood, StepNumber } from '../types/drawing';
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  compileDrawing,
  renderKidsFrame,
} from '../utils/canvasRenderer';
import {
  createRecordingSessionMusic,
  MusicPlaybackHandle,
  startKidsMusic,
} from '../utils/musicEngine';
import { PracticeCanvasOverlay } from './PracticeCanvasOverlay';

interface DrawingStudioPlayerProps {
  project: DrawingProject;
  channelHandle: string;
  customTitle: string;
  musicMood: MusicMood;
  currentTime: number;
  onTimeChange: (t: number) => void;
  recordRequestNonce: number;
}

const SPEED_OPTIONS = [0.75, 1, 1.5, 2] as const;

export const DrawingStudioPlayer: React.FC<DrawingStudioPlayerProps> = ({
  project,
  channelHandle,
  customTitle,
  musicMood,
  currentTime,
  onTimeChange,
  recordRequestNonce,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);

  const rafRef = useRef<number>(0);
  const musicHandleRef = useRef<MusicPlaybackHandle | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recMusicStopRef = useRef<(() => void) | null>(null);
  const downloadUrlRef = useRef<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [practiceMode, setPracticeMode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>(
    `Pronto para reproduzir ou gravar em Full HD 1920×1080 (${project.duration}s).`
  );
  const [downloadReady, setDownloadReady] = useState<{
    url: string;
    filename: string;
    ext: string;
  } | null>(null);

  const compiled = useMemo(() => compileDrawing(project), [project]);

  const renderOptions = useMemo(
    () => ({
      channelHandle,
      customTitle,
      showCelebration: true,
    }),
    [channelHandle, customTitle]
  );

  const drawAtTime = useCallback(
    (t: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!ctx) return;
      renderKidsFrame(ctx, compiled, t, renderOptions);
    },
    [compiled, renderOptions]
  );

  const stopPlayback = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setIsPlaying(false);
    if (musicHandleRef.current) {
      musicHandleRef.current.stop();
      musicHandleRef.current = null;
    }
  }, []);

  const stopRecording = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setIsRecording(false);
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    recorderRef.current = null;
    if (recMusicStopRef.current) {
      recMusicStopRef.current();
      recMusicStopRef.current = null;
    }
  }, []);

  // Re-render current frame whenever project, options, or currentTime changes while idle
  useEffect(() => {
    let cancelled = false;
    const ensureFont =
      document.fonts && document.fonts.load
        ? document.fonts.load('700 76px Fredoka').catch(() => {})
        : Promise.resolve();

    ensureFont.then(() => {
      if (!cancelled) {
        drawAtTime(currentTime);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [drawAtTime, currentTime]);

  // Cleanup when switching project or unmounting
  useEffect(() => {
    return () => {
      stopPlayback();
      stopRecording();
    };
  }, [project.id, stopPlayback, stopRecording]);

  useEffect(() => {
    return () => {
      if (downloadUrlRef.current) {
        URL.revokeObjectURL(downloadUrlRef.current);
      }
    };
  }, []);

  const startPlayback = useCallback(
    (fromTime?: number) => {
      if (isRecording) return;
      stopPlayback();

      const startAt =
        fromTime !== undefined
          ? fromTime
          : currentTime >= project.duration - 0.5
          ? 0
          : currentTime;

      const handle = startKidsMusic(
        musicMood,
        project.duration,
        startAt,
        playbackSpeed,
        !isMuted
      );
      musicHandleRef.current = handle;
      setIsPlaying(true);

      const startedWall = performance.now();

      const tick = () => {
        const elapsed = ((performance.now() - startedWall) / 1000) * playbackSpeed;
        const nextT = startAt + elapsed;
        if (nextT >= project.duration) {
          drawAtTime(project.duration - 0.01);
          onTimeChange(project.duration - 0.01);
          stopPlayback();
          return;
        }
        drawAtTime(nextT);
        onTimeChange(nextT);
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [
      currentTime,
      drawAtTime,
      isMuted,
      isRecording,
      musicMood,
      onTimeChange,
      playbackSpeed,
      project.duration,
      stopPlayback,
    ]
  );

  const handleTogglePlay = () => {
    if (isRecording) return;
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  };

  const handleRestart = () => {
    if (isRecording) return;
    onTimeChange(0);
    startPlayback(0);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (musicHandleRef.current) {
      musicHandleRef.current.setMuted(nextMuted);
    }
  };

  const handleScrub = (val: number) => {
    if (isRecording) return;
    if (isPlaying) {
      stopPlayback();
    }
    onTimeChange(val);
    drawAtTime(val);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (practiceMode || isRecording) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * CANVAS_WIDTH;
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_HEIGHT;

    // Check if user clicked on one of the 6 step guide cards (1160..1840)
    if (x >= 1160 && x <= 1840) {
      for (let k = 1 as StepNumber; k <= 6; k = (k + 1) as StepNumber) {
        const cardY = 160 + (k - 1) * 133;
        if (y >= cardY && y <= cardY + 125) {
          const stepStart = project.stepWindows[k][0];
          onTimeChange(stepStart);
          startPlayback(stepStart);
          return;
        }
      }
    }
  };

  const startVideoRecording = useCallback(() => {
    if (isRecording) return;
    stopPlayback();
    setPracticeMode(false);
    setDownloadReady(null);

    const canvas = canvasRef.current;
    if (!canvas) return;

    const candidates = [
      'video/mp4;codecs=avc1.640028,mp4a.40.2',
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm',
    ];
    const mimeType =
      typeof MediaRecorder !== 'undefined'
        ? candidates.find((m) => MediaRecorder.isTypeSupported(m)) || ''
        : '';

    if (!mimeType) {
      setStatusMessage(
        'Seu navegador não suporta gravação de vídeo. Use o Google Chrome atualizado.'
      );
      return;
    }

    const sessionAudio = createRecordingSessionMusic(musicMood, project.duration);
    recMusicStopRef.current = sessionAudio.stop;

    const stream = canvas.captureStream(30);
    sessionAudio.stream.getAudioTracks().forEach((tr) => stream.addTrack(tr));

    const chunks: BlobPart[] = [];
    const rec = new MediaRecorder(stream, {
      mimeType,
      videoBitsPerSecond: 8_000_000,
    });
    recorderRef.current = rec;

    const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';

    rec.ondataavailable = (ev) => {
      if (ev.data.size > 0) chunks.push(ev.data);
    };

    rec.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType.split(';')[0] });
      if (downloadUrlRef.current) {
        URL.revokeObjectURL(downloadUrlRef.current);
      }
      const url = URL.createObjectURL(blob);
      downloadUrlRef.current = url;
      const slug = project.id.replace(/[^a-z0-9-]/gi, '-').toLowerCase();
      const filename = `desenhe-${slug}-1920x1080.${ext}`;

      setDownloadReady({ url, filename, ext });
      setStatusMessage(
        ext === 'webm'
          ? `Vídeo pronto em WebM (compatível com YouTube e editores): ${filename}`
          : `Vídeo Full HD pronto em MP4: ${filename}`
      );
      setIsRecording(false);
      if (recMusicStopRef.current) {
        recMusicStopRef.current();
        recMusicStopRef.current = null;
      }
    };

    setIsRecording(true);
    setStatusMessage(`Gravando 1920×1080… 0 / ${project.duration} s`);
    rec.start(500);

    const t0 = performance.now();
    const recordLoop = () => {
      const t = (performance.now() - t0) / 1000;
      if (t >= project.duration) {
        drawAtTime(project.duration - 0.01);
        onTimeChange(project.duration - 0.01);
        setTimeout(() => {
          if (recorderRef.current && recorderRef.current.state !== 'inactive') {
            recorderRef.current.stop();
          }
        }, 550);
        return;
      }
      drawAtTime(t);
      onTimeChange(t);
      setStatusMessage(
        `Gravando vídeo 1920×1080… ${Math.min(project.duration, Math.round(t))} / ${project.duration} s (mantenha esta aba visível)`
      );
      rafRef.current = requestAnimationFrame(recordLoop);
    };

    rafRef.current = requestAnimationFrame(recordLoop);
  }, [drawAtTime, isRecording, musicMood, onTimeChange, project.duration, project.id, stopPlayback]);

  // Allow external trigger from header primary CTA
  const lastRecordNonceRef = useRef(recordRequestNonce);
  useEffect(() => {
    if (recordRequestNonce !== lastRecordNonceRef.current) {
      lastRecordNonceRef.current = recordRequestNonce;
      startVideoRecording();
    }
  }, [recordRequestNonce, startVideoRecording]);

  const handleDownloadThumbnail = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Render crisp final frame before exporting thumbnail
    const ctx = canvas.getContext('2d');
    if (ctx) {
      renderKidsFrame(ctx, compiled, 61.9, renderOptions);
    }
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `capa-${project.id}-1920x1080.png`;
    link.click();
    // Restore current time frame
    if (ctx && currentTime < 61.9) {
      renderKidsFrame(ctx, compiled, currentTime, renderOptions);
    }
  };

  const handleFullscreen = () => {
    const el = stageWrapperRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const activeStep = useMemo(() => {
    let step = 0;
    for (let k = 1 as StepNumber; k <= 6; k = (k + 1) as StepNumber) {
      if (currentTime >= project.stepWindows[k][0]) step = k;
    }
    return step;
  }, [currentTime, project.stepWindows]);

  return (
    <div className="space-y-4">
      {/* 1920x1080 Kids Channel Canvas Stage */}
      <PracticeCanvasOverlay active={practiceMode}>
        <div
          ref={stageWrapperRef}
          className="relative w-full aspect-video rounded-2xl overflow-hidden bg-white shadow-lg border border-slate-200"
        >
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            onClick={handleCanvasClick}
            className="w-full h-full block cursor-pointer"
          />
        </div>
      </PracticeCanvasOverlay>

      {/* Timeline Scrubber */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-600 tabular-nums w-10">
            {Math.floor(currentTime)}s
          </span>
          <input
            type="range"
            min={0}
            max={project.duration - 0.05}
            step={0.1}
            value={currentTime}
            disabled={isRecording}
            onChange={(e) => handleScrub(Number(e.target.value))}
            aria-label="Linha do tempo do desenho"
            className="flex-1 accent-sky-600 cursor-pointer disabled:opacity-50"
          />
          <span className="text-xs font-semibold text-slate-500 tabular-nums w-10 text-right">
            {project.duration}s
          </span>
        </div>

        {/* Quick Step Jump Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500 mr-1">
            Ir para:
          </span>
          <button
            type="button"
            disabled={isRecording}
            onClick={() => handleScrub(0)}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeStep === 0
                ? 'bg-sky-100 text-sky-900'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Início
          </button>
          {([1, 2, 3, 4, 5, 6] as StepNumber[]).map((step) => {
            const isActive = activeStep === step;
            return (
              <button
                key={step}
                type="button"
                disabled={isRecording}
                onClick={() => handleScrub(project.stepWindows[step][1] - 0.2)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Passo {step}
              </button>
            );
          })}
          <button
            type="button"
            disabled={isRecording}
            onClick={() => handleScrub(63)}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentTime >= 62
                ? 'bg-amber-100 text-amber-900'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Finalizado
          </button>
        </div>

        {/* Primary Playback & Export Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isRecording}
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl bg-sky-600 text-white hover:bg-sky-700 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? 'Pausar' : 'Assistir com música'}
            </button>

            <button
              type="button"
              disabled={isRecording}
              onClick={handleRestart}
              title="Reiniciar do começo"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reiniciar
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              title={isMuted ? 'Ativar música' : 'Silenciar música'}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              {isMuted ? 'Sem som' : 'Música'}
            </button>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {SPEED_OPTIONS.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  disabled={isRecording || isPlaying}
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors tabular-nums whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
                    playbackSpeed === spd
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isRecording}
              onClick={() => setPracticeMode((p) => !p)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
                practiceMode
                  ? 'bg-amber-500 border-amber-500 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Pencil className="w-4 h-4" />
              {practiceMode ? 'Sair da Prática' : 'Desenhar Junto'}
            </button>

            <button
              type="button"
              disabled={isRecording}
              onClick={handleDownloadThumbnail}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <ImageDown className="w-4 h-4" />
              Capa PNG
            </button>

            <button
              type="button"
              disabled={isRecording}
              onClick={startVideoRecording}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <Video className="w-4 h-4" />
              {isRecording ? 'Gravando...' : 'Gravar Vídeo 1920×1080'}
            </button>

            <button
              type="button"
              onClick={handleFullscreen}
              title="Tela cheia"
              aria-label="Tela cheia"
              className="inline-flex items-center justify-center p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Status / Export Link */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1">
          <span>{statusMessage}</span>
          {downloadReady && (
            <a
              href={downloadReady.url}
              download={downloadReady.filename}
              className="inline-flex items-center gap-1.5 font-bold text-orange-600 hover:text-orange-700 underline"
            >
              <Download className="w-3.5 h-3.5" />
              Baixar {downloadReady.filename}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
