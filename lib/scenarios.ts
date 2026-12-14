// Shared by the chat page and /api/chat, so the server only accepts known scenarios.
export const SCENARIOS: Record<string, string> = {
  'Restaurant': 'Du bist in einem Restaurant und möchtest essen bestellen',
  'Hotel': 'Du checkst in ein Hotel ein und hast Fragen zur Unterkunft',
  'Shopping': 'Du bist auf einem Markt und möchtest Souvenirs kaufen',
  'Transport': 'Du brauchst Hilfe mit dem Transport und der Navigation',
  'Notfall': 'Du hast einen kleinen Notfall und brauchst Hilfe',
  'Smalltalk': 'Du triffst jemanden und möchtest ein Gespräch führen',
};

export const DEFAULT_SCENARIO = 'Du bist auf Reisen und führst ein Gespräch';

export const ALLOWED_SCENARIOS = new Set([...Object.values(SCENARIOS), DEFAULT_SCENARIO]);

export function getScenario(catName: string): string {
  for (const [key, value] of Object.entries(SCENARIOS)) {
    if (catName.toLowerCase().includes(key.toLowerCase())) return value;
  }
  return DEFAULT_SCENARIO;
}
