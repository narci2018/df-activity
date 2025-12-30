Page({
    data: {},
    testGo: function() {
        console.log('=== 测试开始 ===');
        console.log('准备跳转到:', '/pages/admin/activity_types/activity_types');
        
        wx.showToast({
            title: '测试中...',
            icon: 'loading'
        });
        
        setTimeout(() => {
            wx.navigateTo({
                url: '/pages/admin/activity_types/activity_types',
                success: (res) => {
                    console.log('✅ 跳转成功', res);
                    wx.showToast({
                        title: '成功！',
                        icon: 'success'
                    });
                },
                fail: (err) => {
                    console.error('❌ 跳转失败:', err);
                    wx.showToast({
                        title: '失败: ' + err.errMsg,
                        icon: 'none',
                        duration: 3000
                    });
                }
            });
        }, 500);
    }
});