// src/3adapters/repositories/CommonRepository.js
class CommonRepository {
    constructor(Business, BusinessStats,
        Category, BusinessCategory,
        City
    ) {
        this.Business = Business;
        this.BusinessStats = BusinessStats;

        this.Category = Category;
        this.BusinessCategory = BusinessCategory;

        this.City = City;
    }

    // گرفتن لیست تمام دسته‌بندی‌ها
    async getCategories() {
        return await this.Category.findAll({
            attributes: ['category_id', 'category_name'],
            order: [['category_name', 'ASC']]
        });
    }
    // گرفتن لیست تمام شهرها
    async getCities() {
        return await this.City.findAll({
            attributes: ['city_id', 'city_name'],
            order: [['city_name', 'ASC']]
        });
    }
    // گرفتن اطلاعات یک بیزینس مشخص
    async getBusinessById2(businessId) {
        return await this.Business.findByPk(businessId);
    }
    // گرفتن اطلاعات یک بیزینس مشخص 
    async getBusinessById(businessId) {
        return await this.Business.findOne({
            where: { business_id: businessId },
            include: [
                {
                    model: this.City,
                    attributes: ['city_name']
                },
                {
                    model: this.Category,
                    as: 'Categories',
                    through: { attributes: [] }, // اگر نمی‌خواهید فیلدهای جدول واسط برگردانده شوند
                    attributes: ['category_name']
                },
                {
                    model: this.BusinessStats
                }
            ]
        });
    }
    // گرفتن یک لیست از بیزینس های مشخص
    async getBusinessesList(filters, orderr, offsett) {
        console.log(orderr)
        return await this.Business.findAll({
            where: filters,
            include: [
                {
                    model: this.Category,
                    as: 'Categories',
                    through: { attributes: [] },
                    attributes: ['category_id', 'category_name'],
                    where: filters['$Categories.category_id$'] ? { category_id: filters['$Categories.category_id$'] } : undefined
                },
                {
                    model: this.City,
                    attributes: ['city_id', 'city_name'],
                    where: filters['$City.city_id$'] ? { city_id: filters['$City.city_id$'] } : undefined
                },
                {
                    model: this.BusinessStats,
                    attributes: ['count_view', 'count_comments', 'avg_rate']
                }
            ],
            limit: 20,
            offset: offsett,
            order: [[this.BusinessStats, orderr[0][0], orderr[0][1]]],
            subQuery: false
        });
    }
    // ایجاد بیزینس جدید
    async createBusiness(businessData) {
        return await this.Business.create(businessData);
    }
    // اضافه کردن دسته‌بندی به بیزینس
    async createBusinessCategories(businessId, categoryIds) {
        const records = categoryIds.map(categoryId => ({
            business_id: businessId,
            category_id: categoryId
        }));
        return await this.BusinessCategory.bulkCreate(records);
    }
    // ایجاد جدول آمارهای بیزینس
    async createBusinessStats(businessId) {
        return this.BusinessStats.create({business_id: businessId});
    }



    async findOneBusinessCategory(businessId, categoryId) {
        return this.BusinessCategory.findOne({
            where: {
                business_id: businessId,
                category_id: categoryId
            }
        });
    }
    async deleteOneBusinessCategory(businessId, categoryId) {
        return this.BusinessCategory.destroy({
            where: {
                business_id: businessId,
                category_id: categoryId
            }
        });
    }
    async createOneBusinessCategory(businessId, categoryId) {
        return this.BusinessCategory.create({
            business_id: businessId,
            category_id: categoryId
        });
    }
    
}

module.exports = CommonRepository;
