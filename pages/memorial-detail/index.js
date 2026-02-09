Page({
  data: {
    pet: {
      name: "桃乐",
      breed: "金毛",
      life: "2018.05.12 - 2024.03.01",
      quote: "谢谢你陪我走过四季",
      background: "星空暮色",
      gifts: [
        { name: "点蜡烛", cost: 5, icon: "🕯️" },
        { name: "送爱心", cost: 0, icon: "❤️" },
        { name: "鲜花", cost: 5, icon: "🌸" },
        { name: "星宠币", cost: 1, icon: "⭐" }
      ],
      memories: [
        { user: "用户AAAA", date: "2025.03.10", content: "点亮了一支蜡烛" },
        { user: "用户BBB", date: "2025.06.13", content: "写下思念动态" }
      ],
      letters: [
        { title: "想你了", content: "今天也梦见你在草地上奔跑。" }
      ]
    },
    coinBalance: 120,
    giftList: [
      { name: "玩具", cost: 5 },
      { name: "罐头", cost: 5 },
      { name: "磨牙棒", cost: 5 },
      { name: "狗粮", cost: 10 },
      { name: "猫粮", cost: 10 },
      { name: "鸡肉干", cost: 5 }
    ]
  },
  handleGiftSend(e) {
    const cost = Number(e.currentTarget.dataset.cost);
    if (cost > this.data.coinBalance) {
      wx.showModal({
        title: "星宠币不足",
        content: "余额不足，请充值后再送礼。",
        confirmText: "去充值",
        success: () => {
          wx.showToast({ title: "跳转充值", icon: "none" });
        }
      });
      return;
    }
    this.setData({ coinBalance: this.data.coinBalance - cost });
    wx.showToast({ title: "宠物已收到", icon: "success" });
  },
  handleWriteLetter() {
    wx.showModal({
      title: "写信祝福",
      content: "每封信消耗 5 星宠币，可设置公开或私密。",
      showCancel: false
    });
  },
  handleSaveMemory() {
    wx.showToast({ title: "已保存时光记忆", icon: "success" });
  }
});
