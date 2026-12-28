/**
 * Mark 6 combinatorics C(n,k), drag-split (胆拖), rebate (FS) & tie-49 calculator (MIT License)
 * Online calculators: https://808008080.xyz/tools/calculator & https://808008080.xyz/tools/rebate
 */
export function comb(n, k) {
  if (k < 0 || k > n) return 0;
  let res = 1;
  const m = Math.min(k, n - k);
  for (let i = 1; i <= m; i++) res = (res * (n - i + 1)) / i;
  return Math.round(res);
}

/** 计算复式或胆拖总注数，自动拆分含本命主肖 / 含 0 尾组合数 */
export function splitSpecialTier({ dan = [], tuo = [], k = 3, specialKey = "马" }) {
  const need = k - dan.length;
  if (need < 0 || tuo.length < need) return { total: 0, specialBets: 0, normalBets: 0 };
  const total = comb(tuo.length, need);
  if (dan.includes(specialKey)) return { total, specialBets: total, normalBets: 0 };
  if (tuo.includes(specialKey)) {
    const specialBets = comb(tuo.length - 1, need - 1);
    return { total, specialBets, normalBets: total - specialBets };
  }
  return { total, specialBets: 0, normalBets: total };
}

/** 核算退水(FS)、扣水净本与包码保本码数 */
export function calcRebateSummary({ bets, stakePerBet, rebatePct = 4, odds = 47 }) {
  const gross = bets * stakePerBet;
  const fs = +(gross * (rebatePct / 100)).toFixed(2);
  const netCost = +(gross - fs).toFixed(2);
  const maxBreakEvenCount = Math.floor(odds / (1 - rebatePct / 100));
  return { gross, fs, netCost, maxBreakEvenCount };
}
