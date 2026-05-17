export interface ExplicitProb {
  id: string;
  word: string;
  context: string[]; // For N=2, context is ["<s>"] or ["word"].
  prob: number;
}

export type NGramModelSize = 1 | 2 | 3;
