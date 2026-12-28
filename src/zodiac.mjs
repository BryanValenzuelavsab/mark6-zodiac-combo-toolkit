/**
 * Mark 6 (香港 / 新澳门 / 老澳门) 49-number zodiac & wave helper (MIT License)
 * Online interactive tools: https://808008080.xyz/tools
 */
export const ZODIAC_CYCLE = ["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"];
export const RED_WAVE = new Set([1,2,7,8,12,13,18,19,23,24,29,30,34,35,40,45,46]);
export const BLUE_WAVE = new Set([3,4,9,10,14,15,20,25,26,31,36,37,41,42,47,48]);

export function getWave(n) {
  if (RED_WAVE.has(n)) return "red";
  if (BLUE_WAVE.has(n)) return "blue";
  return "green";
}

export function getZodiacForNumber(num, lunarYear = 2026) {
  const benmingIdx = ((lunarYear - 2020) % 12 + 12) % 12; // 2020=鼠, 2026=马
  const idx = (benmingIdx - ((num - 1) % 12) + 12) % 12;
  return ZODIAC_CYCLE[idx];
}

export function buildZodiacTable(lunarYear = 2026) {
  const map = {};
  for (let n = 1; n <= 49; n++) {
    const z = getZodiacForNumber(n, lunarYear);
    (map[z] ||= []).push(String(n).padStart(2, "0"));
  }
  return map;
}
