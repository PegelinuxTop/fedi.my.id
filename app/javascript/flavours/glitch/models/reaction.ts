import type { ApiStatusReactionJSON } from 'flavours/glitch/api_types/reaction';

export type StatusReaction = Omit<ApiStatusReactionJSON, 'account'> & {
  name: string;
  account?: string;
};
