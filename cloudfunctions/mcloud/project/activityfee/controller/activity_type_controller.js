/**
 * 活动类型控制器
 */
const ActivityTypeService = require('../service/activity_type_service.js');
class ActivityTypeController {
    
    /**
     * 获取活动类型列表
     */
    async list(ctx) {
        try {
            const service = new ActivityTypeService(ctx);
            const result = await service.list(ctx.request.query);
            
            ctx.body = {
                success: true,
                data: result,
                message: '获取成功'
            };
        } catch (error) {
            ctx.body = {
                success: false,
                message: error.message || '获取失败'
            };
        }
    }
    
    /**
     * 获取单个活动类型
     */
    async detail(ctx) {
        try {
            const { id } = ctx.request.query;
            
            if (!id) {
                ctx.body = {
                    success: false,
                    message: 'ID不能为空'
                };
                return;
            }
            
            const service = new ActivityTypeService(ctx);
            const result = await service.detail(id);
            
            ctx.body = {
                success: true,
                data: result,
                message: '获取成功'
            };
        } catch (error) {
            ctx.body = {
                success: false,
                message: error.message || '获取失败'
            };
        }
    }
    
    /**
     * 新增活动类型
     */
    async add(ctx) {
        try {
            const data = ctx.request.body;
            
            if (!data.id || !data.title) {
                ctx.body = {
                    success: false,
                    message: 'ID和标题不能为空'
                };
                return;
            }
            
            const service = new ActivityTypeService(ctx);
            const result = await service.add(data);
            
            ctx.body = {
                success: true,
                data: result,
                message: '添加成功'
            };
        } catch (error) {
            ctx.body = {
                success: false,
                message: error.message || '添加失败'
            };
        }
    }
    
    /**
     * 更新活动类型
     */
    async update(ctx) {
        try {
            const { id } = ctx.request.body;
            
            if (!id) {
                ctx.body = {
                    success: false,
                    message: 'ID不能为空'
                };
                return;
            }
            
            const service = new ActivityTypeService(ctx);
            const result = await service.update(id, ctx.request.body);
            
            ctx.body = {
                success: true,
                data: result,
                message: '更新成功'
            };
        } catch (error) {
            ctx.body = {
                success: false,
                message: error.message || '更新失败'
            };
        }
    }
    
    /**
     * 删除活动类型
     */
    async delete(ctx) {
        try {
            const { id } = ctx.request.body;
            
            if (!id) {
                ctx.body = {
                    success: false,
                    message: 'ID不能为空'
                };
                return;
            }
            
            const service = new ActivityTypeService(ctx);
            const result = await service.delete(id);
            
            ctx.body = {
                success: true,
                data: result,
                message: '删除成功'
            };
        } catch (error) {
            ctx.body = {
                success: false,
                message: error.message || '删除失败'
            };
        }
    }
}
module.exports = new ActivityTypeController();
