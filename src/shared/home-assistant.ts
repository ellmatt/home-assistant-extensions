/** Only the parts of Home Assistant that the cards need. */
export interface HomeAssistant {
  /** Language from the user profile, e.g. "de" */
  language?: string;
  states: Record<string, EntityState>;
  connection: {
    subscribeMessage<T>(
      callback: (message: T) => void,
      message: { type: string; entity_id: string },
    ): Promise<() => void>;
  };
  callService(
    domain: string,
    service: string,
    data: Record<string, unknown>,
    target: { entity_id: string },
  ): Promise<unknown>;
}

export interface EntityState {
  state: string;
  attributes: { friendly_name?: string; supported_features?: number };
}

/** What Home Assistant expects from every dashboard card */
export interface DashboardCard<Config = unknown> extends HTMLElement {
  /** Set by Home Assistant on every state change */
  hass: HomeAssistant;
  /** Receives the settings from the dashboard. Throws an error when they are invalid. */
  setConfig(config: Config): void;
  /** Height of the card, 1 is about 50 pixels */
  getCardSize(): number;
}

/** The static part of a card, an interface for the class itself */
export interface DashboardCardClass<Config = unknown> {
  new (): DashboardCard<Config>;
  /** Settings for a new card from the card picker */
  getStubConfig(): Partial<Config>;
}

declare global {
  interface Window {
    customCards?: { type: string; name: string; description: string }[];
  }
}

/** Makes a card available in dashboards and in the card picker */
export function registerCard<Config>(
  type: string,
  card: DashboardCardClass<Config>,
  info: { name: string; description: string },
): void {
  if (customElements.get(type)) return;
  customElements.define(type, card);
  (window.customCards ??= []).push({ type, ...info });
}
