// 数说中国 · China in Numbers — 全部数据（每项标注来源与年份）
// 数据来源：国家统计局《2024年国民经济和社会发展统计公报》及历年统计公报、各省统计公报。

export const SOURCES = {
  bulletin2024: "国家统计局《2024年国民经济和社会发展统计公报》",
  bulletins: "国家统计局历年《国民经济和社会发展统计公报》",
  provinces: "各省（区、市）2024年统计公报",
};

// 首页头条指标（2024 年）
export const HEADLINES = [
  { label: "国内生产总值 GDP", value: "134.91", unit: "万亿元", delta: "+5.0%", note: "2024 年 · 初步核算" },
  { label: "年末全国人口", value: "140,828", unit: "万人", delta: "-139 万", note: "2024 年末 · 较上年末" },
  { label: "城镇化率", value: "67.00", unit: "%", delta: "+0.84 个点", note: "2024 年末常住人口" },
  { label: "人均 GDP", value: "95,749", unit: "元", delta: "+5.1%", note: "2024 年 · 按年均人口算" },
  { label: "居民人均可支配收入", value: "41,314", unit: "元", delta: "+5.3%", note: "2024 年 · 名义增速" },
  { label: "社会消费品零售总额", value: "48.79", unit: "万亿元", delta: "+3.5%", note: "2024 年" },
  { label: "居民消费价格 CPI", value: "+0.2", unit: "%", delta: "温和上涨", note: "2024 年 · 比上年" },
  { label: "城镇调查失业率", value: "5.1", unit: "%", delta: "年平均", note: "2024 年 · 低于调控目标" },
];

// 人口：年末总人口（万人），2015–2024
export const POPULATION_SERIES = [
  { year: 2015, total: 137462 }, { year: 2016, total: 138271 },
  { year: 2017, total: 139008 }, { year: 2018, total: 139538 },
  { year: 2019, total: 140005 }, { year: 2020, total: 141178 },
  { year: 2021, total: 141260 }, { year: 2022, total: 141175 },
  { year: 2023, total: 140967 }, { year: 2024, total: 140828 },
];

// 人口：2024 年自然变动
export const POPULATION_2024 = {
  births: 954, birthRate: 6.77, deaths: 1093, deathRate: 7.76, naturalRate: -0.99,
  urban: 94350, urbanRate: 67.0, rural: 46478,
};

// 人口：2024 年年龄结构
export const AGE_STRUCTURE = [
  { group: "0–15 岁", people: 23994, share: 17.1 },
  { group: "16–59 岁", people: 85798, share: 60.9 },
  { group: "60 岁及以上", people: 31031, share: 22.0 },
];
export const AGE_65_SHARE = 15.6; // 65 岁及以上占 15.6%（22,023 万人）

// 经济：GDP 同比增速（%），2015–2024（公布值）
export const GDP_GROWTH = [
  { year: 2015, rate: 6.9 }, { year: 2016, rate: 6.7 }, { year: 2017, rate: 6.9 },
  { year: 2018, rate: 6.6 }, { year: 2019, rate: 6.0 }, { year: 2020, rate: 2.2 },
  { year: 2021, rate: 8.1 }, { year: 2022, rate: 3.0 }, { year: 2023, rate: 5.2 },
  { year: 2024, rate: 5.0 },
];

// 经济：2024 年三次产业（亿元 / 占比%）
export const GDP_SECTORS = [
  { name: "第一产业", value: 91414, share: 6.8 },
  { name: "第二产业", value: 492087, share: 36.5 },
  { name: "第三产业", value: 765583, share: 56.7 },
];

// 民生：全国居民人均可支配收入（元），2020–2024
export const INCOME_SERIES = [
  { year: 2020, value: 32189 }, { year: 2021, value: 35128 },
  { year: 2022, value: 36883 }, { year: 2023, value: 39218 },
  { year: 2024, value: 41314 },
];
export const INCOME_2024 = { urban: 54188, rural: 23119, median: 34707 };

// 地区：2024 年 GDP 前十省份（亿元）
export const PROVINCE_GDP = [
  { name: "广东", gdp: 141634 }, { name: "江苏", gdp: 137008 },
  { name: "山东", gdp: 98566 }, { name: "浙江", gdp: 90131 },
  { name: "四川", gdp: 64697 }, { name: "河南", gdp: 63590 },
  { name: "湖北", gdp: 60013 }, { name: "福建", gdp: 57761 },
  { name: "上海", gdp: 53927 }, { name: "湖南", gdp: 53231 },
];

// 地区：2024 年末常住人口前十省份（万人）
export const PROVINCE_POPULATION = [
  { name: "广东", pop: 12780 }, { name: "山东", pop: 10080 },
  { name: "河南", pop: 9785 }, { name: "江苏", pop: 8526 },
  { name: "四川", pop: 8364 }, { name: "河北", pop: 7378 },
  { name: "浙江", pop: 6670 }, { name: "湖南", pop: 6536 },
  { name: "安徽", pop: 6123 }, { name: "湖北", pop: 5834 },
];
