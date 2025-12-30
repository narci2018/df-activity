Page({
    data: {
        modules: [
            {
                name: '活动管理',
                items: [
                    { name: '活动类型管理', url: '/pages/admin/activity_types/activity_types', icon: 'type' },
                    { name: '活动列表', url: '/pages/admin/activity/list/admin_activity_list', icon: 'activity' },
                    { name: '添加活动', url: '/pages/admin/activity/add/admin_activity_add', icon: 'add' }
                ]
            },
            {
                name: '用户管理', 
                items: [
                    { name: '用户列表', url: '/pages/admin/user/list/admin_user_list', icon: 'user' },
                    { name: '管理员管理', url: '/pages/admin/mgr/list/admin_mgr_list', icon: 'admin' }
                ]
            }
        ]
    },
    
    onLoad: function() {
        console.log('管理快捷入口加载完成');
    },
    
    navigateTo: function(e) {
        const url = e.currentTarget.dataset.url;
        wx.navigateTo({ url: url });
    }
});