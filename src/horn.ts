let audio: AudioContext | undefined

// Two short beeps, like an auto-rickshaw in traffic. Made with code, so there is no sound file.
export function honk() {
  audio ??= new AudioContext()
  for (const wait of [0, 0.2]) {
    const start = audio.currentTime + wait
    const volume = audio.createGain()
    volume.connect(audio.destination)
    volume.gain.setValueAtTime(0.0001, start)
    volume.gain.exponentialRampToValueAtTime(0.09, start + 0.02)
    volume.gain.setValueAtTime(0.09, start + 0.1)
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.15)
    for (const pitch of [392, 494]) {
      const tone = audio.createOscillator()
      tone.type = 'square'
      tone.frequency.value = pitch
      tone.connect(volume)
      tone.start(start)
      tone.stop(start + 0.16)
    }
  }
}
