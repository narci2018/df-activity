const pageHelper = require('../../helper/page_helper.js');
module.exports = {
    isAdmin: function(page) {
        // 简化版管理员检查
        return page.data && page.data.isAdmin;
    }
};