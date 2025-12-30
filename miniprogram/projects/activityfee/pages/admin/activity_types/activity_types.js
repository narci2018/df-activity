Page({
  data: {
    list: [{_id: '1', name: '测试类型', desc: '测试描述'}],
    showForm: false,
    form: {name: '', desc: ''},
    editingId: null
  },
  
  showAdd() {
    this.setData({showForm: true, form: {name: '', desc: ''}, editingId: null});
  },
  
  edit(e) {
    const id = e.currentTarget.dataset.id;
    const item = this.data.list.find(x => x._id === id);
    this.setData({showForm: true, form: {name: item.name, desc: item.desc}, editingId: id});
  },
  
  del(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({list: this.data.list.filter(x => x._id !== id)});
    wx.showToast({title: '删除成功'});
  },
  
  onName(e) { this.setData({'form.name': e.detail.value}); },
  onDesc(e) { this.setData({'form.desc': e.detail.value}); },
  
  save() {
    const {name, desc} = this.data.form;
    if (!name.trim()) return wx.showToast({title: '请输入名称', icon: 'none'});
    
    if (this.data.editingId) {
      // 编辑
      const list = this.data.list.map(x => x._id === this.data.editingId ? {...x, name, desc} : x);
      this.setData({list, showForm: false});
    } else {
      // 新增
      const newItem = {_id: Date.now().toString(), name, desc};
      this.setData({list: [...this.data.list, newItem], showForm: false});
    }
    wx.showToast({title: '保存成功'});
  },
  
  cancel() { this.setData({showForm: false}); }
});