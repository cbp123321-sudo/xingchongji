Page({
  data: {
    price: 9.9,
    steps: [
      "填写宠物信息",
      "上传照片与故事",
      "选择纪念背景",
      "确认并支付"
    ],
    hugCopy: "它已经住进了这里。\n不会被删除，\n不会被遗忘。\n当你想它的时候，\n这里的灯一直为你们亮着。"
  },
  handleCreate() {
    wx.showModal({
      title: "创建完成",
      content: this.data.hugCopy,
      showCancel: false
    });
  }
});
