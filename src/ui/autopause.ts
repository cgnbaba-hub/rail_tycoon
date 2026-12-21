/**
 * Auto-pause when the browser tab is hidden. Pure state logic (no DOM) so it can be tested.
 * Only a pause caused by us is ever lifted again; a manual pause stays a manual pause.
 */
export class AutoPause {
  /** Speed to restore, or null when we did not pause the game. */
  private resumeSpeed: number | null = null;

  get active(): boolean {
    return this.resumeSpeed !== null;
  }

  /** Tab became hidden. Returns the speed to switch to, or null for no change. */
  onHidden(currentSpeed: number): number | null {
    if (this.resumeSpeed !== null || currentSpeed <= 0) return null;
    this.resumeSpeed = currentSpeed;
    return 0;
  }

  /** Tab became visible. Returns the speed to restore, or null to leave things alone. */
  onVisible(currentSpeed: number): number | null {
    const resume = this.resumeSpeed;
    this.resumeSpeed = null;
    if (resume === null || currentSpeed !== 0) return null;
    return resume;
  }

  /** The speed was changed by the player or a game event: forget any pending auto-resume. */
  onSpeedChanged(): void {
    this.resumeSpeed = null;
  }
}
