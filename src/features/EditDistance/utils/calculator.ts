import { Arrow, CellData, EditDistanceConfig } from '@/src/types/editDistance';

/**
 * Tính toán ma trận khoảng cách chỉnh sửa (Edit Distance)
 * và lưu vết đường đi (arrows) cho mỗi bước.
 */
export function calculateEditDistance(config: EditDistanceConfig): CellData[][] {
  const { source, target, insertCost, deleteCost, substituteCost } = config;
  const m = source.length;
  const n = target.length;
  
  const dp: CellData[][] = Array.from({ length: m + 1 }, () => 
    Array.from({ length: n + 1 }, () => ({ val: 0, arrows: [] }))
  );

  // Khởi tạo gốc
  dp[0][0] = { val: 0, arrows: [] };

  // Khởi tạo cột đầu tiên (chỉ có thao tác xóa)
  for (let i = 1; i <= m; i++) {
    dp[i][0] = { val: dp[i - 1][0].val + deleteCost, arrows: ['↓'] };
  }
  
  // Khởi tạo hàng đầu tiên (chỉ có thao tác chèn)
  for (let j = 1; j <= n; j++) {
    dp[0][j] = { val: dp[0][j - 1].val + insertCost, arrows: ['←'] };
  }

  // Quy hoạch động để điền ma trận
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const isMatch = source[i - 1] === target[j - 1];
      const currentSubCost = isMatch ? 0 : substituteCost;

      const delCost = dp[i - 1][j].val + deleteCost;
      const insCost = dp[i][j - 1].val + insertCost;
      const diagCost = dp[i - 1][j - 1].val + currentSubCost;

      const minCost = Math.min(delCost, insCost, diagCost);
      const arrows: Arrow[] = [];
      
      // Thứ tự ưu tiên thêm mũi tên giống như yêu cầu bài toán: ↙ ↓ ←
      if (diagCost === minCost) arrows.push('↙');
      if (delCost === minCost) arrows.push('↓');
      if (insCost === minCost) arrows.push('←');

      dp[i][j] = { val: minCost, arrows };
    }
  }

  // Truy vết (Backtracking) để tìm đường đi tối ưu
  const queue: [number, number][] = [[m, n]];
  const visited = new Set<string>();
  
  while (queue.length > 0) {
    const coords = queue.shift();
    if (!coords) continue;
    const [i, j] = coords;

    const key = `${i},${j}`;
    if (visited.has(key)) continue;
    visited.add(key);
    
    dp[i][j].isOptimalPath = true;
    
    const arrows = dp[i][j].arrows;
    if (arrows.includes('↙') && i > 0 && j > 0) queue.push([i - 1, j - 1]);
    if (arrows.includes('↓') && i > 0) queue.push([i - 1, j]);
    if (arrows.includes('←') && j > 0) queue.push([i, j - 1]);
  }

  // Đánh dấu ô (0, 0)
  dp[0][0].isOptimalPath = true;

  return dp;
}
