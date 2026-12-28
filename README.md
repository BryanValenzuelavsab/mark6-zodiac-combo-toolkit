# 六合彩 49 码换肖数据集与复式退水开源工具库 (`mark6-zodiac-combo-toolkit`)

> **免费在线交互版**：[六合彩免费工具大厅](https://808008080.xyz/tools?utm_source=github) ｜ [在线挑码助手](https://808008080.xyz/tools/picker?utm_source=github) ｜ [复式胆拖计算器](https://808008080.xyz/tools/calculator?utm_source=github) ｜ [退水与 49 和局计算器](https://808008080.xyz/tools/rebate?utm_source=github) ｜ [49 码生肖表](https://808008080.xyz/zodiac?utm_source=github)

面向香港、新澳门、老澳门六合彩开发者与数据整理者的零依赖 MIT 开源参考库，包含：

- **2025–2028 连续四年跨春节换肖 49 码 JSON 数据集**（`data/mark6-2025.json` ～ `data/mark6-2028.json`）：严格按农历正月初一切换本命 5 码、红蓝绿三波色与六十甲子纳音五行。
- **零依赖 ES Module 数学工具**：
  - `src/zodiac.mjs`：任意农历年份 49 码生肖映射与波色归类；
  - `src/combo-rebate.mjs`：组合数学 `C(n,k)`、胆拖自动拆主肖/零尾注数、退水(FS)与包码保本上限计算。

## 快速使用示例

```js
import { buildZodiacTable } from './src/zodiac.mjs';
import { splitSpecialTier, calcRebateSummary } from './src/combo-rebate.mjs';

console.log(buildZodiacTable(2026)['马']); // ['01', '13', '25', '37', '49']
console.log(splitSpecialTier({ dan: ['马', '蛇'], tuo: ['龙','兔','虎','牛','鼠','猪','狗','鸡','猴','羊'], k: 3, specialKey: '马' }));
// => { total: 10, specialBets: 10, normalBets: 0 }
console.log(calcRebateSummary({ bets: 10, stakePerBet: 130, rebatePct: 4, odds: 9.2 }));
```

## 配套免费网页工具与桌面录单软件

- 网页版免登录直用：[速录宝免费工具大厅 (https://808008080.xyz/tools)](https://808008080.xyz/tools?utm_source=github)
- 微信自动收单 + 80+ 玩法高速手动录单软件：[速录宝官网 (https://808008080.xyz)](https://808008080.xyz/?utm_source=github)