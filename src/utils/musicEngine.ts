import { MusicMood } from '../types/drawing';

interface MusicConfig {
  beat: number;
  chords: number[][];
  pentatonic: number[];
  melodyPattern: number[];
  oscA: OscillatorType;
  oscB: OscillatorType;
}

const MUSIC_THEMES: Record<MusicMood, MusicConfig> = {
  alegre: {
    beat: 0.62,
    chords: [
      [261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
    ],
    pentatonic: [523.25, 587.33, 659.25, 783.99, 880.0],
    melodyPattern: [0, 2, 3, 2, 4, 3, 2, 1, 2, 3, 4, 3, 2, 0, 1, 0],
    oscA: 'triangle',
    oscB: 'sine',
  },
  caixinha: {
    beat: 0.56,
    chords: [
      [293.66, 369.99, 440.0],
      [220.0, 277.18, 329.63],
      [246.94, 293.66, 369.99],
      [196.0, 246.94, 293.66],
    ],
    pentatonic: [587.33, 659.25, 739.99, 880.0, 987.77],
    melodyPattern: [0, 1, 2, 4, 3, 2, 1, 0, 2, 3, 4, 2, 1, 2, 0, 1],
    oscA: 'sine',
    oscB: 'sine',
  },
  aventura: {
    beat: 0.54,
    chords: [
      [261.63, 329.63, 392.0],
      [293.66, 349.23, 440.0],
      [196.0, 246.94, 293.66],
      [261.63, 329.63, 392.0],
    ],
    pentatonic: [523.25, 587.33, 659.25, 783.99, 1046.5],
    melodyPattern: [0, 0, 2, 3, 4, 3, 2, 4, 3, 2, 1, 2, 3, 2, 0, 2],
    oscA: 'triangle',
    oscB: 'triangle',
  },
};

export interface MusicPlaybackHandle {
  stop: () => void;
  setMuted: (muted: boolean) => void;
}

export function startKidsMusic(
  mood: MusicMood,
  duration: number,
  startOffsetSeconds = 0,
  playbackRate = 1,
  connectToSpeakers = true,
  streamDestination?: MediaStreamAudioDestinationNode
): MusicPlaybackHandle {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ac = new AudioCtx();
  const master = ac.createGain();
  const speakerGain = ac.createGain();

  const remainingDuration = Math.max(1, (duration - startOffsetSeconds) / playbackRate);
  master.gain.setValueAtTime(0.38, ac.currentTime);
  master.gain.setValueAtTime(0.38, ac.currentTime + Math.max(0.1, remainingDuration - 2.5));
  master.gain.linearRampToValueAtTime(0.0001, ac.currentTime + remainingDuration);

  if (streamDestination) {
    // Route into a new MediaStreamDestination on the same AudioContext if passed, or create one
    master.connect(streamDestination);
  }
  if (connectToSpeakers) {
    speakerGain.gain.value = 1;
    master.connect(speakerGain);
    speakerGain.connect(ac.destination);
  }

  const cfg = MUSIC_THEMES[mood] || MUSIC_THEMES.alegre;
  const beat = cfg.beat / playbackRate;
  const t0 = ac.currentTime + 0.06;

  function scheduleNote(freq: number, t: number, vol: number, dur: number): void {
    const o1 = ac.createOscillator();
    const o2 = ac.createOscillator();
    const g = ac.createGain();
    o1.type = cfg.oscA;
    o1.frequency.value = freq;
    o2.type = cfg.oscB;
    o2.frequency.value = freq * 2;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o1.connect(g);
    o2.connect(g);
    g.connect(master);
    o1.start(t);
    o2.start(t);
    o1.stop(t + dur + 0.05);
    o2.stop(t + dur + 0.05);
  }

  const totalBars = Math.ceil(remainingDuration / (4 * beat));
  const startBar = Math.floor(startOffsetSeconds / (4 * cfg.beat));

  for (let b = 0; b < totalBars; b++) {
    const bar = startBar + b;
    const ch = cfg.chords[bar % cfg.chords.length];
    const bt = t0 + b * 4 * beat;

    scheduleNote(ch[0] / 2, bt, 0.16, 2.0 / playbackRate);
    scheduleNote(ch[0] / 2, bt + 2 * beat, 0.1, 1.1 / playbackRate);

    const arpOrder = [0, 2, 1, 2, 0, 2, 1, 2];
    for (let i = 0; i < 8; i++) {
      scheduleNote(ch[arpOrder[i]] * 2, bt + (i * beat) / 2, 0.065, 0.7 / playbackRate);
    }

    for (let j = 0; j < 4; j++) {
      const idx = cfg.melodyPattern[(bar % 4) * 4 + j];
      scheduleNote(cfg.pentatonic[idx], bt + j * beat, 0.115, 1.1 / playbackRate);
    }
  }

  return {
    stop: () => {
      try {
        ac.close();
      } catch {
        // Ignore close errors
      }
    },
    setMuted: (muted: boolean) => {
      speakerGain.gain.setValueAtTime(muted ? 0 : 1, ac.currentTime);
    },
  };
}

export function createRecordingSessionMusic(
  mood: MusicMood,
  duration: number
): { stream: MediaStream; stop: () => void } {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ac = new AudioCtx();
  const dest = ac.createMediaStreamDestination();
  const master = ac.createGain();

  master.gain.setValueAtTime(0.4, ac.currentTime);
  master.gain.setValueAtTime(0.4, ac.currentTime + Math.max(0.1, duration - 3));
  master.gain.linearRampToValueAtTime(0.0001, ac.currentTime + duration);
  master.connect(dest);
  master.connect(ac.destination);

  const cfg = MUSIC_THEMES[mood] || MUSIC_THEMES.alegre;
  const beat = cfg.beat;
  const t0 = ac.currentTime + 0.1;

  function note(freq: number, t: number, vol: number, dur: number): void {
    const o1 = ac.createOscillator();
    const o2 = ac.createOscillator();
    const g = ac.createGain();
    o1.type = cfg.oscA;
    o1.frequency.value = freq;
    o2.type = cfg.oscB;
    o2.frequency.value = freq * 2;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o1.connect(g);
    o2.connect(g);
    g.connect(master);
    o1.start(t);
    o2.start(t);
    o1.stop(t + dur + 0.05);
    o2.stop(t + dur + 0.05);
  }

  for (let bar = 0; bar * 4 * beat < duration; bar++) {
    const ch = cfg.chords[bar % cfg.chords.length];
    const bt = t0 + bar * 4 * beat;
    note(ch[0] / 2, bt, 0.16, 2.2);
    note(ch[0] / 2, bt + 2 * beat, 0.1, 1.2);
    const arpOrder = [0, 2, 1, 2, 0, 2, 1, 2];
    for (let i = 0; i < 8; i++) {
      note(ch[arpOrder[i]] * 2, bt + (i * beat) / 2, 0.07, 0.8);
    }
    for (let j = 0; j < 4; j++) {
      const idx = cfg.melodyPattern[(bar % 4) * 4 + j];
      note(cfg.pentatonic[idx], bt + j * beat, 0.12, 1.2);
    }
  }

  return {
    stream: dest.stream,
    stop: () => {
      try {
        ac.close();
      } catch {
        // Ignore close errors
      }
    },
  };
}
