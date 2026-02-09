Page({
  data: {
    banners: [
      {
        title: "AI宠物肖像预约开启",
        desc: "上传照片，生成专属星空肖像",
      },
      {
        title: "小红书宠物故事征集",
        desc: "写下回忆，赢取星宠币",
      }
    ],
    dailyQuote: "爱不会因离别而消逝，为你的爱宠创建专属纪念馆",
    memorials: [
      {
        id: 1,
        name: "桃乐",
        breed: "金毛",
        days: 2189,
        story: "谢谢你陪我走过四季",
        candles: 128,
        hearts: 412,
        flowers: 86,
        coins: 320
      },
      {
        id: 2,
        name: "奶糖",
        breed: "英短",
        days: 1432,
        story: "每天都记得你的呼噜",
        candles: 72,
        hearts: 256,
        flowers: 54,
        coins: 188
      }
    ],
    rescueBase: {
      name: "流浪星光基地",
      supporters: 862,
      intro: "每周组织一次免费助力活动，为流浪动物送去食物与医疗支持。",
      activity: "本周助力：冬季暖窝补给计划"
    },
    coinBalance: 120
  },
  handleSignIn() {
    wx.showToast({
      title: "签到成功 +5 星宠币",
      icon: "success"
    });
    this.setData({
      coinBalance: this.data.coinBalance + 5
    });
  },
  handleSearch() {
    wx.showToast({
      title: "打开搜索",
      icon: "none"
    });
  },
  handleRescueSupport() {
    wx.showModal({
      title: "助力流浪基地",
      content: "感谢你的助力，基地已收到你的爱心。",
      showCancel: false
    });
  },
  goMemorialDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/memorial-detail/index?id=${id}`
    });
  }
});
