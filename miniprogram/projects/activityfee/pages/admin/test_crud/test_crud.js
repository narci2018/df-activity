Page({
  data: {
    items: [
      {id: 1, name: '春游活动', desc: '春季户外活动'},
      {id: 2, name: '秋游活动', desc: '秋季户外活动'},
      {id: 3, name: '体育比赛', desc: '各类体育竞技活动'}
    ],
    showForm: false,
    showDeleteConfirm: false,
    editingId: null,
    deleteItemId: null,
    deleteItemName: '',
    formData: {
      name: '',
      desc: ''
    }
  },
  
  // 显示新增表单
  showAddForm() {
    this.setData({
      showForm: true,
      editingId: null,
      formData: {name: '', desc: ''}
    });
  },
  
  // 编辑项目
  editItem(e) {
    const id = e.currentTarget.dataset.id;
    const item = this.data.items.find(item => item.id === id);
    if (item) {
      this.setData({
        showForm: true,
        editingId: id,
        formData: {name: item.name, desc: item.desc}
      });
    }
  },
  
  // 删除项目
  deleteItem(e) {
    const id = e.currentTarget.dataset.id;
    const item = this.data.items.find(item => item.id === id);
    if (item) {
      this.setData({
        showDeleteConfirm: true,
        deleteItemId: id,
        deleteItemName: item.name
      });
    }
  },
  
  // 隐藏表单
  hideForm() {
    this.setData({showForm: false});
  },
  
  // 隐藏删除确认
  hideDeleteConfirm() {
    this.setData({showDeleteConfirm: false});
  },
  
  // 输入处理
  onNameInput(e) {
    this.setData({'formData.name': e.detail.value});
  },
  
  onDescInput(e) {
    this.setData({'formData.desc': e.detail.value});
  },
  
  // 保存项目
  saveItem() {
    const {name, desc} = this.data.formData;
    
    if (!name.trim()) {
      wx.showToast({
        title: '请输入名称',
        icon: 'none'
      });
      return;
    }
    
    if (this.data.editingId) {
      // 编辑现有项目
      const items = this.data.items.map(item => {
        if (item.id === this.data.editingId) {
          return {...item, name: name.trim(), desc: desc.trim()};
        }
        return item;
      });
      
      this.setData({
        items: items,
        showForm: false
      });
      
      wx.showToast({
        title: '编辑成功',
        icon: 'success'
      });
    } else {
      // 新增项目
      const newItem = {
        id: Date.now(),
        name: name.trim(),
        desc: desc.trim()
      };
      
      this.setData({
        items: [...this.data.items, newItem],
        showForm: false
      });
      
      wx.showToast({
        title: '新增成功',
        icon: 'success'
      });
    }
  },
  
  // 确认删除
  confirmDelete() {
    const items = this.data.items.filter(item => item.id !== this.data.deleteItemId);
    
    this.setData({
      items: items,
      showDeleteConfirm: false
    });
    
    wx.showToast({
      title: '删除成功',
      icon: 'success'
    });
  }
});