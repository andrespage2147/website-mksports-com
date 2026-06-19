const contentSections = [
  {
    id: "sports-live",
    title: "MK体育 直播赛事",
    keywords: ["mk体育", "直播", "比分", "赛程"],
    items: [
      { name: "足球直播", tags: ["英超", "西甲", "欧冠"] },
      { name: "篮球直播", tags: ["NBA", "CBA", "欧洲联赛"] }
    ]
  },
  {
    id: "highlights",
    title: "精彩集锦",
    keywords: ["集锦", "回放", "进球"],
    items: [
      { name: "今日十佳球", tags: ["扣篮", "世界波"] },
      { name: "经典战役", tags: ["决赛", "逆转"] }
    ]
  },
  {
    id: "news-feed",
    title: "MK体育 新闻资讯",
    keywords: ["新闻", "转会", "报道"],
    items: [
      { name: "转会传闻", tags: ["球星", "俱乐部"] },
      { name: "赛事前瞻", tags: ["分析", "预测"] }
    ]
  }
];

const siteConfig = {
  baseUrl: "https://website-mksports.com",
  siteName: "MK体育",
  defaultLang: "zh-CN"
};

function searchContent(query, sections = contentSections) {
  const results = [];
  const lowerQuery = query.toLowerCase();

  sections.forEach(section => {
    const sectionMatch =
      section.title.toLowerCase().includes(lowerQuery) ||
      section.keywords.some(kw => kw.toLowerCase().includes(lowerQuery));

    const matchedItems = section.items.filter(item => {
      return (
        item.name.toLowerCase().includes(lowerQuery) ||
        item.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      );
    });

    if (sectionMatch || matchedItems.length > 0) {
      results.push({
        section: section.id,
        sectionTitle: section.title,
        matchedItems: matchedItems.length > 0 ? matchedItems : section.items.slice(0, 2)
      });
    }
  });

  return results.length > 0 ? results : [{ notice: "未找到匹配内容", query }];
}

function filterByTag(tag, sections = contentSections) {
  const lowerTag = tag.toLowerCase();
  const output = [];

  sections.forEach(section => {
    const filtered = section.items.filter(item =>
      item.tags.some(t => t.toLowerCase() === lowerTag)
    );
    if (filtered.length > 0) {
      output.push({ section: section.id, sectionTitle: section.title, items: filtered });
    }
  });

  return output;
}

function getSectionKeywords(sectionId) {
  const section = contentSections.find(s => s.id === sectionId);
  return section ? section.keywords : [];
}

console.log("MK体育 内容地图已加载");
console.log("示例搜索 'NBA':", searchContent("NBA"));
console.log("按标签筛选 '决赛':", filterByTag("决赛"));
console.log("获取分区关键词:", getSectionKeywords("sports-live"));