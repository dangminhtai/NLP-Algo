import { useState, useMemo } from 'react';
import { calculateEditDistance } from '../utils/calculator';
import { CellData, EditDistanceConfig } from '@/src/types/editDistance';

export function useEditDistance(initialConfig: EditDistanceConfig) {
  const [config, setConfig] = useState<EditDistanceConfig>(initialConfig);

  const updateConfig = (newConfig: Partial<EditDistanceConfig>) => {
    setConfig((prev) => ({ ...prev, ...newConfig }));
  };

  const matrix = useMemo(() => {
    // Đảm bảo không lỗi nếu chuỗi rỗng
    if (!config.source && !config.target) return [[{ val: 0, arrows: [], isOptimalPath: true }]] as CellData[][];
    return calculateEditDistance(config);
  }, [config]);

  return {
    config,
    updateConfig,
    matrix,
  };
}
