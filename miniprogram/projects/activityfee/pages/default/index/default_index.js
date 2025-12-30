const App = getApp();
Page({
    data: {
        cur: 'hot',
        cateList: [],
        vouchList: [],
        newList: [],
        hotList: [],
        bannerList: [],
        showLoading: true,
        activityTypesLoaded: false
    },
    
    onLoad: function (options) {
        this.getSystemInfoNew();
        this.loadActivityTypes();
        this.loadVouchList();
        this.loadNewList();
        this.loadHotList();
        this.loadBannerList();
    },
    
    // 新的API调用方式
    getSystemInfoNew: function() {
        try {
            wx.getSystemSetting({ success: (res) => console.log('系统设置:', res) });
            wx.getDeviceInfo({ success: (res) => console.log('设备信息:', res) });
            wx.getWindowInfo({ success: (res) => console.log('窗口信息:', res) });
            wx.getAppBaseInfo({ success: (res) => console.log('应用信息:', res) });
        } catch (error) {
            console.log('API调用失败，使用默认值');
        }
    },
    
    // 修复：使用正确的API地址
    getApiUrl: function(path) {
        // 这里使用相对路径，通过云函数代理
        return '/api' + path; // 或者直接使用云函数URL
        // 临时方案：直接使用模拟数据
        // return 'https://your-domain.com/api' + path;
    },
    
    loadActivityTypes: function() {
        const that = this;
        
        // 临时方案：直接使用默认数据，避免网络请求
        console.log('⚠️ 使用默认活动类型数据（网络请求已跳过）');
        that.loadDefaultTypes();
        
        /* 网络请求方案（需要配置API地址）：
        wx.request({
            url: that.getApiUrl('/activity/types/list'),
            method: 'GET',
            success: function(res) {
                if (res.data.success && res.data.data) {
                    that.setData({ cateList: res.data.data, activityTypesLoaded: true });
                } else {
                    that.loadDefaultTypes();
                }
            },
            fail: function(err) {
                console.error('加载失败', err);
                that.loadDefaultTypes();
            }
        });
        */
    },
    
    loadDefaultTypes: function() {
        const defaultTypes = [
            { id: 1, title: '展览市集' }, { id: 2, title: '交友聚会' },
            { id: 3, title: '运动健康' }, { id: 4, title: '休闲娱乐' },
            { id: 5, title: '儿童亲子' }, { id: 6, title: '户外出游' },
            { id: 7, title: '演出曲艺' }, { id: 8, title: '读书会' },
            { id: 9, title: '公益活动' }, { id: 10, title: '学术讲座' },
            { id: 11, title: '行业活动' }, { id: 12, title: '其他活动' }
        ];
        this.setData({ cateList: defaultTypes, activityTypesLoaded: true });
    },
    
    // 修复：添加缺失的bindCurTap方法
    bindCurTap: function(e) {
        const cur = e.currentTarget.dataset.cur;
        this.setData({ cur });
        console.log('切换到:', cur);
    },
    
    // 简化其他加载方法（使用模拟数据）
    loadVouchList: function() {
        this.setData({ vouchList: [] });
    },
    loadNewList: function() {
        this.setData({ newList: [] });
    },
    loadHotList: function() {
        this.setData({ hotList: [] });
    },
    loadBannerList: function() {
        this.setData({ bannerList: [] });
    },
    
    url: function(e) {
        const { type, url } = e.currentTarget.dataset;
        (type === 'relaunch' ? wx.reLaunch : wx.navigateTo)({ url });
    },
    
    switchTab: function(e) {
        this.setData({ cur: e.currentTarget.dataset.cur });
    },
    
    onPullDownRefresh: function() {
        this.loadActivityTypes();
        setTimeout(() => wx.stopPullDownRefresh(), 1000);
    },
    
    onShareAppMessage: function() {
        return { title: '活动报名平台', path: '/pages/default/index/default_index' };
    }
});
