// Disabled Audio Manager - completely silent
class SoundManager {
  public toggleMute(): boolean {
    return true;
  }

  public getMuted(): boolean {
    return true;
  }

  public playClick() {}
  public playHover() {}
  public playBootSound() {}
  public playAgentPulse() {}
}

export const soundFx = new SoundManager();
