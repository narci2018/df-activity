/**
 * 活动类型服务
 */
const Base = require('../core/base.js');
class ActivityTypeService extends Base {
    
    /**
     * 获取活动类型列表
     * @param {Object} params - 查询参数
     * @returns {Promise<Array>} 活动类型列表
     */
    async list(params = {}) {
        try {
            const { status = 1 } = params;
            
            // 从数据库查询活动类型
            const sql = `
                SELECT 
                    id, 
                    title, 
                    icon, 
                    sort_order as sortOrder,
                    status
                FROM activity_types 
                WHERE status = ? 
                ORDER BY sort_order ASC, id ASC
            `;
            
            const result = await this.db.query(sql, [status]);
            
            // 如果没有数据，返回默认的12个类型（向后兼容）
            if (result.length === 0) {
                return this.getDefaultTypes();
            }
            
            return result;
        } catch (error) {
            this.logger.error('获取活动类型失败', error);
            throw error;
        }
    }
    
    /**
     * 获取默认活动类型（向后兼容）
     */
    getDefaultTypes() {
        return [
            { id: 1, title: '展览市集', icon: '', sortOrder: 1, status: 1 },
            { id: 2, title: '交友聚会', icon: '', sortOrder: 2, status: 1 },
            { id: 3, title: '运动健康', icon: '', sortOrder: 3, status: 1 },
            { id: 4, title: '休闲娱乐', icon: '', sortOrder: 4, status: 1 },
            { id: 5, title: '儿童亲子', icon: '', sortOrder: 5, status: 1 },
            { id: 6, title: '户外出游', icon: '', sortOrder: 6, status: 1 },
            { id: 7, title: '演出曲艺', icon: '', sortOrder: 7, status: 1 },
            { id: 8, title: '读书会', icon: '', sortOrder: 8, status: 1 },
            { id: 9, title: '公益活动', icon: '', sortOrder: 9, status: 1 },
            { id: 10, title: '学术讲座', icon: '', sortOrder: 10, status: 1 },
            { id: 11, title: '行业活动', icon: '', sortOrder: 11, status: 1 },
            { id: 12, title: '其他活动', icon: '', sortOrder: 12, status: 1 }
        ];
    }
    
    /**
     * 获取单个活动类型详情
     */
    async detail(id) {
        const sql = `
            SELECT id, title, icon, sort_order as sortOrder, status
            FROM activity_types WHERE id = ?
        `;
        const result = await this.db.query(sql, [id]);
        return result[0] || null;
    }
    
    /**
     * 新增活动类型
     */
    async add(data) {
        const { id, title, icon = '', sortOrder = 0, status = 1 } = data;
        
        const sql = `
            INSERT INTO activity_types (id, title, icon, sort_order, status)
            VALUES (?, ?, ?, ?, ?)
        `;
        
        return await this.db.query(sql, [id, title, icon, sortOrder, status]);
    }
    
    /**
     * 更新活动类型
     */
    async update(id, data) {
        const { title, icon, sortOrder, status } = data;
        
        const updates = [];
        const params = [];
        
        if (title !== undefined) {
            updates.push('title = ?');
            params.push(title);
        }
        if (icon !== undefined) {
            updates.push('icon = ?');
            params.push(icon);
        }
        if (sortOrder !== undefined) {
            updates.push('sort_order = ?');
            params.push(sortOrder);
        }
        if (status !== undefined) {
            updates.push('status = ?');
            params.push(status);
        }
        
        if (updates.length === 0) {
            return { affectedRows: 0 };
        }
        
        params.push(id);
        const sql = `UPDATE activity_types SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
        
        return await this.db.query(sql, params);
    }
    
    /**
     * 删除活动类型
     */
    async delete(id) {
        const sql = `DELETE FROM activity_types WHERE id = ?`;
        return await this.db.query(sql, [id]);
    }
}
module.exports = ActivityTypeService;
