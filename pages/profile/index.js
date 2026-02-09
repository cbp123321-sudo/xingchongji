Page({
  data: {
    user: {
      name: "星宠用户",
      level: "纪念守护者",
      coins: 120
    },
    benefits: [
      { title: "每日签到", desc: "+5 纪念币" },
      { title: "送爱心点赞", desc: "+1 纪念币" },
      { title: "点亮蜡烛", desc: "奖励纪念币" },
      { title: "助力流浪基地", desc: "获得纪念币" }
    ],
    partner: {
      title: "合作推广",
      desc: "绑定合作机构ID，生成专属分销海报二维码。"
    }
  },
  handleGeneratePoster() {
    wx.showToast({ title: "已生成推广二维码", icon: "success" });
  }
});
