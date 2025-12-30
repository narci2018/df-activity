const AdminBiz = require('../../../../comm/biz/admin_biz.js');
const pageHelper = require('../../../../helper/page_helper.js');
const cloudHelper = require('../../../../helper/cloud_helper.js');
Page({
    data: {
        id: '',
        name: '',
        desc: '',
        isEdit: false,
        isLoad: false
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: async function (options) {
        if (!AdminBiz.isAdmin(this)) return;
        
        let id = options.id || '';
        if (id) {
            this.setData({
                id: id,
                isEdit: true
            });
            await this._loadDetail(id);
        } else {
            this.setData({
                isLoad: true
            });
        }
    },
    /**
     * 加载详情
     */
    _loadDetail: async function (id) {
        try {
            let opts = {
                title: '加载中'
            };
            let res = await cloudHelper.callCloudData('activity_type/get_detail', { id }, opts);
            this.setData({
                name: res.name || '',
                desc: res.desc || '',
                isLoad: true
            });
        } catch (err) {
            console.error('加载详情失败:', err);
            pageHelper.showErrToast('加载失败');
        }
    },
    /**
     * 输入框绑定
     */
    bindInput: function(e) {
        let key = e.currentTarget.dataset.key;
        let value = e.detail.value;
        this.setData({
            [key]: value
        });
    },
    /**
     * 提交保存
     */
    submit: async function() {
        let { name, desc, id, isEdit } = this.data;
        
        // 数据验证
        if (!name || name.trim() === '') {
            pageHelper.showErrToast('请输入类型名称');
            return;
        }
        
        let data = {
            name: name.trim(),
            desc: desc.trim()
        };
        
        if (isEdit) {
            data.id = id;
        }
        
        let callback = async () => {
            try {
                let opts = {
                    title: isEdit ? '更新中' : '创建中'
                };
                let api = isEdit ? 'activity_type/update' : 'activity_type/add';
                await cloudHelper.callCloudSumbit(api, data, opts);
                
                pageHelper.showSuccToast(isEdit ? '更新成功' : '创建成功');
                
                // 返回上一页并刷新
                setTimeout(() => {
                    let pages = getCurrentPages();
                    if (pages.length > 1) {
                        let prevPage = pages[pages.length - 2];
                        if (prevPage._loadTypeList) {
                            prevPage._loadTypeList();
                        }
                        wx.navigateBack();
                    }
                }, 1000);
                
            } catch (err) {
                console.error('提交失败:', err);
                pageHelper.showErrToast('提交失败');
            }
        };
        
        let msg = isEdit ? `确认更新活动类型"${name}"吗？` : `确认创建活动类型"${name}"吗？`;
        pageHelper.showConfirm(msg, callback);
    }
});