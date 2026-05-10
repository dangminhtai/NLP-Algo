export type Arrow = '↙' | '↓' | '←';

export interface CellData {
  val: number;
  arrows: Arrow[];
  isOptimalPath?: boolean;
}

export interface EditDistanceConfig {
  source: string;
  target: string;
  insertCost: number;
  deleteCost: number;
  substituteCost: number;
}
