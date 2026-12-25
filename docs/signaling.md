<script setup>
import { ref } from 'vue'
const rate = ref(15)
</script>

# 信号传递

卖家比买家更了解车况。他主动提出一年质保，希望买家相信这辆车可靠。这种主动传递信息的行为叫作**发信号**。

## 试算质保成本

假设一年内最多维修一次，每次由卖家承担 20,000 元，买家愿意为质保多付 3,000 元。拖动滑块，看看卖家什么时候愿意提供质保。

<label for="rate">一年内维修概率 · {{ rate }}%</label>
<input id="rate" type="range" min="0" max="50" v-model.number="rate" style="display:block;width:100%;margin:18px 0;accent-color:var(--vp-c-brand-1)">
<div aria-live="polite" class="tip custom-block">
预期成本 {{ rate * 200 }} 元 · 预期净收益 {{ 3000-rate*200 }} 元<br>
{{ rate === 15 ? '刚好持平。' : rate < 15 ? '提供质保有利可图。' : '维修支出预计会超过溢价。' }}
</div>

## 为什么是 15%

3,000 ÷ 20,000 = 15%。在这个假设下，一旦维修概率超过 15%，卖家就得倒贴钱。试着分别代入 2% 和 40%，看看两种车况的差距。

如果条款排除了最常见的故障，或者卖家可以轻易拒赔，这份质保能传递的信息就会变少。
