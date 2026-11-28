// 数说中国 — 五个栏目：总览 / 人口 / 经济 / 民生 / 地区。
// 版式按报纸数据版来：头条大数、细线分隔的数字清单、编辑手记、图上批注。
import {
  SOURCES, HEADLINES, POPULATION_SERIES, POPULATION_2024, AGE_65_SHARE,
  GDP_GROWTH, GDP_SECTORS, INCOME_SERIES, INCOME_2024, PROVINCE_GDP, PROVINCE_POPULATION,
} from "./data.js";
import { lineChart, barChart, hBarChart, donut, COLORS } from "./charts.js";

function sourceNote(key) {
  return `<p class="source">数据来源：${SOURCES[key]}。口径如有修订，以国家统计局最新公布为准。</p>`;
}

// 头条之外的指标，做成细线分隔的清单（不要卡片阵列）
function figureList() {
  const rows = HEADLINES.slice(1).map((k) => `
    <div class="fig-row">
      <span class="fig-label">${k.label}</span>
      <span class="fig-value">${k.value}<small>${k.unit}</small></span>
      <span class="fig-note">${k.delta} · ${k.note}</span>
    </div>`).join("");
  return `<div class="fig-list">${rows}</div>`;
}

export function viewOverview() {
  return `
  <section class="lead">
    <div class="lead-main">
      <p class="kicker">头条 · 经济总量</p>
      <div class="lead-num">134.91<small> 万亿元</small></div>
      <p class="lead-cap">2024 年国内生产总值，增长 5.0%。摊到每个月，是 11 万多亿；
      广东一省的 GDP 装进来，能装九个半。这个数是初步核算数，明年还会修订——统计局的规矩，先报后修。</p>
      <aside class="handnote">
        <h4>编辑手记</h4>
        <p>这一页的数字都来自《2024 年国民经济和社会发展统计公报》。挑的时候我们留了个心眼：
        只放「公布时点能对得上」的数，不放预测。有一处要提醒：人均可支配收入 41,314 元是全国平均，
        折合每月 3,443 元——你若觉得和自己对不上，多半没记错，中位数只有 34,707 元，民生页里细说。</p>
      </aside>
    </div>
    <div class="lead-side">
      <h3 class="rail-title">本期数字</h3>
      ${figureList()}
    </div>
  </section>

  <h2 class="section-title">十年增速，一条过山车</h2>
  <div class="chart-block">
    ${barChart(GDP_GROWTH.map((d) => ({ x: d.year, y: d.rate })),
      { unit: "%", height: 250, annotate: [{ i: 5, text: "疫情那年" }, { i: 6, text: "次年反弹" }] })}
    <p class="read-note">2020 年的坑有多深，2021 年的反弹就有多陡，两根柱子要连着看。
    2023 年起回到 5% 上下——基数已经是百万亿量级，这个速度不算慢。</p>
  </div>

  <h2 class="section-title">人口见顶之后</h2>
  <div class="chart-block">
    ${lineChart(POPULATION_SERIES.map((d) => ({ x: d.year, y: d.total })),
      { height: 240, annotate: [{ i: 6, text: "2021 年 · 141,260 万见顶" }] })}
    <p class="read-note">曲线在 2021 年摸到最高点，之后三年回落 432 万人。
    回落的速度不快，但方向已经定了，人口页有出生、死亡和年龄结构的细账。</p>
  </div>

  <h2 class="section-title">去各页看看</h2>
  <nav class="explore">
    <a href="#/population"><span class="idx">01</span>人口<em>14.08 亿人：谁在变多，谁在变老</em></a>
    <a href="#/economy"><span class="idx">02</span>经济<em>134.91 万亿是怎样拼出来的</em></a>
    <a href="#/society"><span class="idx">03</span>民生<em>收入为什么总觉得「被平均」</em></a>
    <a href="#/regions"><span class="idx">04</span>地区<em>广东一省，占全国一成还多</em></a>
  </nav>

  <aside class="method">
    <h4>怎么读本站的数字</h4>
    <p>一、人口是<b>年末时点数</b>，不是全年平均；二、GDP 与收入是<b>名义值</b>，增速另按不变价算，两者对不上是正常的；
    三、凡写「初步核算」「初步统计」的，之后都会修订，本站跟公报走，不跟传闻走。</p>
  </aside>
  ${sourceNote("bulletin2024")}`;
}

export function viewPopulation() {
  const p = POPULATION_2024;
  return `
  <p class="kicker">人口</p>
  <h1 class="page-title">14.08 亿人，正在变老</h1>
  <p class="page-lede">2024 年末全国人口 140,828 万人，全年出生 954 万、死亡 1,093 万。
  出生数比 2016 年的 1,786 万少了近一半——这是理解这页所有数字的起点。</p>

  <h2 class="section-title">总人口：见顶回落</h2>
  <div class="chart-block">
    ${lineChart(POPULATION_SERIES.map((d) => ({ x: d.year, y: d.total })),
      { labels: true, height: 250, annotate: [{ i: 6, text: "2021 年见顶" }] })}
    <p class="read-note">注意纵轴不是从零起的：十年间总人口只动了 3,000 多万，
    但拐点意义不在量，在方向——这是六十多年来持续增长的第一次掉头。</p>
  </div>

  <div class="two-col">
    <section>
      <h2 class="section-title">2024 年的细账</h2>
      <table class="stat-table">
        <tr><th>出生人口</th><td>954 万人</td><td>出生率 6.77‰</td></tr>
        <tr><th>死亡人口</th><td>1,093 万人</td><td>死亡率 7.76‰</td></tr>
        <tr><th>自然增长</th><td>−139 万人</td><td>−0.99‰</td></tr>
        <tr><th>城镇常住人口</th><td>94,350 万人</td><td>城镇化率 67.00%</td></tr>
        <tr><th>乡村常住人口</th><td>46,478 万人</td><td>占 33.00%</td></tr>
      </table>
      <p class="read-note">城镇化率一年涨 0.84 个百分点，相当于约 1,200 万人从乡村口径转入城镇口径，
      其中既有真搬家，也有就地城镇化。</p>
    </section>
    <section>
      <h2 class="section-title">年龄结构</h2>
      ${donut([
        { name: "0–15 岁", share: 17.1, color: COLORS.blue },
        { name: "16–59 岁", share: 60.9, color: COLORS.ink },
        { name: "60 岁及以上", share: 22.0, color: COLORS.accent },
      ])}
      <p class="read-note">60 岁及以上 31,031 万人——每 5 个人里超过 1 个。
      65 岁及以上占 ${AGE_65_SHARE}%，按国际通行标准，早已越过「中度老龄化」的门槛线。</p>
    </section>
  </div>
  ${sourceNote("bulletins")}`;
}

export function viewEconomy() {
  return `
  <p class="kicker">经济</p>
  <h1 class="page-title">134.91 万亿是怎样拼的</h1>
  <p class="page-lede">第二产业 49.21 万亿、第三产业 76.56 万亿、第一产业 9.14 万亿，加总正好是 134.91 万亿。
  服务业占了大头——这个结构本身，就是这十几年经济转型最直白的注脚。</p>

  <h2 class="section-title">增速：5% 的含金量</h2>
  <div class="chart-block">
    ${barChart(GDP_GROWTH.map((d) => ({ x: d.year, y: d.rate })),
      { unit: "%", height: 250, annotate: [{ i: 5, text: "2020 · 2.2%" }, { i: 9, text: "2024 · 5.0%" }] })}
    <p class="read-note">在 135 万亿的盘子上增长 5%，一年的名义增量约 5.5 万亿，
    相当于凭空多出一个湖南省（5.32 万亿）的经济总量。百分比看着平淡，绝对量并不平淡。</p>
  </div>

  <div class="two-col">
    <section>
      <h2 class="section-title">三次产业构成</h2>
      ${donut(GDP_SECTORS.map((s, i) => ({
        name: `${s.name} ${s.value.toLocaleString("en-US")} 亿元`,
        share: s.share, color: [COLORS.gold, COLORS.ink, COLORS.blue][i],
      })))}
    </section>
    <section>
      <h2 class="section-title">几个值得记住的数</h2>
      <table class="stat-table">
        <tr><th>人均 GDP</th><td>95,749 元</td></tr>
        <tr><th>第一产业增速</th><td>+3.5%</td></tr>
        <tr><th>第二产业增速</th><td>+5.3%</td></tr>
        <tr><th>第三产业增速</th><td>+5.0%</td></tr>
        <tr><th>粮食总产量</th><td>70,650 万吨</td></tr>
        <tr><th>高技术制造业</th><td>增加值 +8.9%</td></tr>
      </table>
      <p class="read-note">粮食产量 2024 年首次站上 7 亿吨台阶；高技术制造业增速比整体工业快近 3 个百分点，
      是公报里最值得多看一眼的一行。</p>
    </section>
  </div>
  ${sourceNote("bulletin2024")}`;
}

export function viewSociety() {
  return `
  <p class="kicker">民生</p>
  <h1 class="page-title">收入，为什么总觉得被平均</h1>
  <p class="page-lede">2024 年居民人均可支配收入 41,314 元，中位数 34,707 元——中位数只有平均数的 84%。
  这不是统计出了错，恰恰是收入分布最真实的样子：少数高收入者把平均线往上拽。</p>

  <h2 class="section-title">五年收入台阶</h2>
  <div class="chart-block">
    ${barChart(INCOME_SERIES.map((d) => ({ x: d.year, y: d.value })), { height: 250 })}
    <p class="read-note">五年涨了 9,125 元，年均名义增速约 6.4%。
    同期 CPI 累计涨幅约 3%，所以实际购买力是实打实往上走的。</p>
  </div>

  <div class="two-col">
    <section>
      <h2 class="section-title">城乡之间</h2>
      <table class="stat-table">
        <tr><th>城镇居民收入</th><td>54,188 元</td><td>+4.6%</td></tr>
        <tr><th>农村居民收入</th><td>23,119 元</td><td>+6.6%</td></tr>
        <tr><th>城乡收入比</th><td>2.34</td><td>比上年收窄</td></tr>
      </table>
      <p class="read-note">农村收入增速连续多年快于城镇，城乡比从十年前的 2.7 一路收窄到 2.34——慢，但一直在动。</p>
    </section>
    <section>
      <h2 class="section-title">物价与饭碗</h2>
      <table class="stat-table">
        <tr><th>居民消费价格 CPI</th><td>+0.2%</td></tr>
        <tr><th>城镇调查失业率</th><td>5.1%（年平均）</td></tr>
        <tr><th>城镇新增就业</th><td>1,256 万人</td></tr>
        <tr><th>社会消费品零售总额</th><td>487,895 亿元 · +3.5%</td></tr>
      </table>
      <p class="read-note">CPI 只涨 0.2%，是近十几年最温和的年份之一；
      就业目标（新增 1,200 万人）则超额完成，饭碗端得比预期稳。</p>
    </section>
  </div>
  ${sourceNote("bulletin2024")}`;
}

export function viewRegions() {
  return `
  <p class="kicker">地区</p>
  <h1 class="page-title">广东一省，占全国一成还多</h1>
  <p class="page-lede">2024 年广东 GDP 141,634 亿元，约占全国 10.5%，体量大致相当于韩国一年的 GDP；
  江苏 137,008 亿元紧随其后，两省的差距只剩不到 5,000 亿。</p>

  <h2 class="section-title">GDP 前十省份（亿元）</h2>
  <div class="chart-block">
    ${hBarChart(PROVINCE_GDP.map((d) => ({ name: d.name, value: d.gdp })))}
    <p class="read-note">前十里东部占六席；四川、河南、湖北、湖南是中西部挑大梁的四个。
    湖北 2024 年站上 6 万亿，是榜单里位置上升最快的一个。</p>
  </div>

  <h2 class="section-title">常住人口前十省份（万人）</h2>
  <div class="chart-block">
    ${hBarChart(PROVINCE_POPULATION.map((d) => ({ name: d.name, value: d.pop })), { color: COLORS.blue })}
    <p class="read-note">广东常住人口 12,780 万，连续多年全国第一，比第二名山东多出约 2,700 万人。
    人口往哪儿流，钱和机会多半也往哪儿流。</p>
  </div>
  ${sourceNote("provinces")}`;
}
