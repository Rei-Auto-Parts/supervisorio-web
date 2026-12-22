/** A API nao respondeu ou respondeu com erro. */
export class PanelUnavailableError extends Error {
  constructor(reason: string) {
    super(`dados indisponiveis: ${reason}`);
    this.name = 'PanelUnavailableError';
  }
}
