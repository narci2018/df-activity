Page({
  data: {},
  onLoad() {
    console.log('测试页面加载成功');
    wx.navigateTo({
      url: '/pages/admin/activity_types/activity_types'
    });
  }
});