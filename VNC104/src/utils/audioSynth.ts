// Ambient memorial background music synthesizer using Web Audio API.
// Creates a very low, soothing drone and a slow, haunting pentatonic flute melody to represent Trường Sơn mountains.

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let delayNode: DelayNode | null = null;
let delayFeedback: GainNode | null = null;
let filterNode: BiquadFilterNode | null = null;

let isPlaying = false;
let droneOscs: OscillatorNode[] = [];
let droneGain: GainNode | null = null;
let timerId: number | null = null;

const PENTATONIC_SCALE = [146.83, 164.81, 196.00, 220.00, 261.63, 293.66, 329.63, 392.00, 440.00]; // D minor/pentatonic-ish scale

export function startAmbientAudio() {
  if (isPlaying) return;
  isPlaying = true;

  try {
    // 1. Create context
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();

    // 2. Setup master chain
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 2.0); // Fade in master volume slowly

    // Low-pass filter to make everything warm, soft, and dark
    filterNode = audioCtx.createBiquadFilter();
    filterNode.type = "lowpass";
    filterNode.frequency.setValueAtTime(800, audioCtx.currentTime);

    // Echo/Delay effect to create massive mountain space/depth
    delayNode = audioCtx.createDelay(2.0);
    delayNode.delayTime.setValueAtTime(0.6, audioCtx.currentTime);
    
    delayFeedback = audioCtx.createGain();
    delayFeedback.gain.setValueAtTime(0.4, audioCtx.currentTime);

    // Connect delay feedback loop
    delayNode.connect(delayFeedback);
    delayFeedback.connect(delayNode);

    // Connect everything
    // Sound sources -> filter -> masterGain -> destination
    // Sound sources -> delayNode -> masterGain -> destination
    filterNode.connect(masterGain);
    delayNode.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    // 3. Start a low, warm drone representing the solemn mist of history
    droneGain = audioCtx.createGain();
    droneGain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    
    // Low roots (D2, A2)
    const droneFreqs = [73.42, 110.00, 146.83];
    droneFreqs.forEach((freq) => {
      if (!audioCtx || !filterNode) return;
      const osc = audioCtx.createOscillator();
      osc.type = "triangle"; // Nice, warm, non-harsh wave
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      
      // Add very slow low-frequency oscillation (lfo) to the frequency for organic movement
      const lfo = audioCtx.createOscillator();
      lfo.frequency.setValueAtTime(0.1 + Math.random() * 0.1, audioCtx.currentTime);
      const lfoGain = audioCtx.createGain();
      lfoGain.gain.setValueAtTime(1.5, audioCtx.currentTime);
      
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      
      osc.connect(droneGain);
      osc.start();
      lfo.start();
      
      droneOscs.push(osc);
      droneOscs.push(lfo as any); // Track to stop later
    });
    
    droneGain.connect(filterNode);

    // 4. Start the slow wandering flute timer
    playNextFluteNote();

  } catch (e) {
    console.error("Failed to start synthesizer audio:", e);
  }
}

function playNextFluteNote() {
  if (!isPlaying || !audioCtx || !filterNode || !delayNode) return;

  try {
    const now = audioCtx.currentTime;
    
    // Choose a random note in the meditative scale
    const noteFreq = PENTATONIC_SCALE[Math.floor(Math.random() * PENTATONIC_SCALE.length)];
    
    // Create synthesizer for the "bamboo flute / sáo trúc"
    const osc = audioCtx.createOscillator();
    osc.type = "sine"; // Pure whistle/bamboo flute tone
    
    const fluteGain = audioCtx.createGain();
    fluteGain.gain.setValueAtTime(0, now);
    
    // Slow swell, organic flute blow (attack)
    fluteGain.gain.linearRampToValueAtTime(0.04, now + 1.2);
    // Slow decay
    fluteGain.gain.exponentialRampToValueAtTime(0.001, now + 4.5);
    
    // Set note frequency with a subtle portamento (slide up from a nearby pitch)
    const startFreq = noteFreq * (0.95 + Math.random() * 0.1);
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(noteFreq, now + 0.5);

    // Add vibrato (sáo trúc players vibrate notes with fingers/breath)
    const vibrato = audioCtx.createOscillator();
    vibrato.frequency.setValueAtTime(4.5 + Math.random() * 2, now); // ~5Hz vibrato
    const vibratoGain = audioCtx.createGain();
    vibratoGain.gain.setValueAtTime(2.5, now);
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);
    
    osc.connect(fluteGain);
    fluteGain.connect(filterNode);
    fluteGain.connect(delayNode); // Send to beautiful canyon delay
    
    osc.start(now);
    vibrato.start(now);
    
    // Stop oscillators after decay to free memory
    osc.stop(now + 5.0);
    vibrato.stop(now + 5.0);

    // Schedule next note with realistic breathing pauses
    const nextInterval = 4000 + Math.random() * 4000;
    timerId = window.setTimeout(playNextFluteNote, nextInterval);

  } catch (e) {
    console.error("Error playing synthesizer note:", e);
  }
}

export function stopAmbientAudio() {
  isPlaying = false;
  
  if (timerId) {
    clearTimeout(timerId);
    timerId = null;
  }

  // Fade out master content slowly
  const fadeTime = 1.0;
  if (audioCtx && masterGain) {
    try {
      masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + fadeTime);
    } catch (e) {
      console.warn(e);
    }
  }

  setTimeout(() => {
    // Fully clean up and close context
    droneOscs.forEach((osc) => {
      try {
        osc.stop();
      } catch (e) {}
    });
    droneOscs = [];

    if (audioCtx) {
      try {
        if (audioCtx.state !== "closed") {
          audioCtx.close();
        }
      } catch (e) {}
      audioCtx = null;
    }
    masterGain = null;
    delayNode = null;
    delayFeedback = null;
    filterNode = null;
    droneGain = null;
  }, fadeTime * 1050);
}

/**
 * Plays a gentle, warm, high-quality tactile soft click sound synthesizer.
 * Simulates a subtle woodblock/droplet physical contact feedback.
 */
export function playSoftClick() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    // Use global audio context if it is running to avoid unnecessary activation overhead, 
    // otherwise spin up a transient one-shot context that auto-closes safely.
    const useGlobal = audioCtx && audioCtx.state === "running";
    const ctx = useGlobal ? audioCtx! : new AudioContextClass();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    // Soft high-frequency peak decaying swiftly to a dry mid-frequency tap sound
    osc.frequency.setValueAtTime(750, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.05);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.015, now + 0.002); // very soft attack
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05); // quick decay

    // Low pass filter to remove harsh clicks and keep it warm, solemn and elegant
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(900, now);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.06);

    if (!useGlobal) {
      setTimeout(() => {
        try {
          if (ctx.state !== "closed") {
            ctx.close();
          }
        } catch (e) {}
      }, 100);
    }
  } catch (e) {
    console.error("Failed to play soft click sound:", e);
  }
}

