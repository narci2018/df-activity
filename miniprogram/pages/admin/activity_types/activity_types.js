Page({
  data: {
    typeList: [
      { _id: '1', name: '春游活动', desc: '春季户外活动', createTime: '2024-01-01 10:00:00' },
      { _id: '2', name: '秋游活动', desc: '秋季户外活动', createTime: '2024-01-01 10:00:00' },
      { _id: '3', name: '体育比赛', desc: '各类体育竞技活动', createTime: '2024-01-01 10:00:00' }
    ],
    isLoad: true,
    searchKey: '',
    showForm: false,
    showDeleteModal: false,
    isEdit: false,
    currentId: null,
    formData: {
      name: '',
      desc: ''
    },
    deleteItem: {
      id: null,
      name: ''
    }
  },
  
  onLoad: function(options) {
    this._loadTypeList();
  },
  
  _loadTypeList: function() {
    this.setData({ isLoad: true });
  },
  
  onSearchInput: function(e) {
    this.setData({ searchKey: e.detail.value });
  },
  
  onSearch: function() {
    wx.showToast({ title: '搜索功能开发中', icon: 'none' });
  },
  
  showAddForm: function() {
    this.setData({
      showForm: true,
      isEdit: false,
      currentId: null,
      formData: { name: '', desc: '' }
    });
  },
  
  showEditForm: function(e) {
    const { id, name, desc } = e.currentTarget.dataset;
    this.setData({
      showForm: true,
      isEdit: true,
      currentId: id,
      formData: { name: name, desc: desc || '' }
    });
  },
  
  hideForm: function() {
    this.setData({ showForm: false });
  },
  
  onNameInput: function(e) {
    this.setData({ 'formData.name': e.detail.value });
  },
  
  onDescInput: function(e) {
    this.setData({ 'formData.desc': e.detail.value });
  },
  
  saveType: function() {
    const { name, desc } = this.data.formData;
    
    if (!name.trim()) {
      wx.showToast({ title: '请输入活动类型名称', icon: 'none' });
      return;
    }
    
    if (this.data.isEdit) {
      const typeList = this.data.typeList.map(item => {
        if (item._id === this.data.currentId) {
          return { ...item, name: name.trim(), desc: desc.trim() };
        }
        return item;
      });
      this.setData({ typeList, showForm: false });
      wx.showToast({ title: '编辑成功', icon: 'success' });
    } else {
      const newType = {
        _id: Date.now().toString(),
        name: name.trim(),
        desc: desc.trim(),
        createTime: new Date().toLocaleString()
      };
      this.setData({ 
        typeList: [...this.data.typeList, newType], 
        showForm: false 
      });
      wx.showToast({ title: '新增成功', icon: 'success' });
    }
  },
  
  showDeleteConfirm: function(e) {
    const { id, name } = e.currentTarget.dataset;
    this.setData({
      showDeleteModal: true,
      deleteItem: { id: id, name: name }
    });
  },
  
  hideDeleteModal: function() {
    this.setData({ showDeleteModal: false });
  },
  
  confirmDelete: function() {
    const { id } = this.data.deleteItem;
    const typeList = this.data.typeList.filter(item => item._id !== id);
    this.setData({ 
      typeList: typeList, 
      showDeleteModal: false 
    });
    wx.showToast({ title: '删除成功', icon: 'success' });
  },
  
  onPullDownRefresh: function() {
    wx.stopPullDownRefresh();
    wx.showToast({ title: '刷新成功', icon: 'success' });
  }
});
