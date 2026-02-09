Page({
  data: {
    headline: "现实没有墓碑，那就给它一片星空",
    messages: [
      {
        pet: "桃乐",
        content: "今晚的星星好亮，像你一样。",
        author: "小鱼",
        date: "2025.06.01"
      },
      {
        pet: "奶糖",
        content: "谢谢你陪我度过孤单的夜晚。",
        author: "阿星",
        date: "2025.05.28"
      }
    ],
    hasCreatedMemorial: true
  },
  handleCreateMessage() {
    if (!this.data.hasCreatedMemorial) {
      wx.showModal({
        title: "还没有纪念馆",
        content: "创建纪念馆后才能发布星球留言。",
        confirmText: "去创建",
        success: () => {
          wx.navigateTo({ url: "/pages/create/index" });
        }
      });
      return;
    }
    wx.showToast({
      title: "选择纪念宠物",
      icon: "none"
    });
  }
});
