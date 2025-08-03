// src/2usecases/common/GetBusinessesListUseCase.js
class GetBusinessesListUseCase {
    constructor(commonRepository, getBusinessListSchema, Op) {
        this.commonRepository = commonRepository;
        this.getBusinessListSchema = getBusinessListSchema;
        this.Op = Op;
    }

    async execute(query) {

        const {error , value} = this.getBusinessListSchema.validate(query , {abortEarly: false, convert: true})
        if (error){
            return ({
                result: false,
                message:`Validation errors:\n ${error.details.map(err => err.message)}`
            });
        } else {
            
            try {
                const { business_name, categories, cities, offset, sort_by } = value;

                const filters = {};

                // فیلتر بر اساس دسته‌بندی‌ها
                if (categories) {
                    const categoryList = Array.isArray(categories) ? categories : categories.split(',').map(Number);
                    filters['$Categories.category_id$'] = { [this.Op.in]: categoryList };
                }
                // فیلتر بر اساس شهرها
                if (cities) {
                    const cityList = Array.isArray(cities) ? cities : cities.split(',').map(Number);
                    filters['city_id'] = { [this.Op.in]: cityList };
                }


                // فیلتر بر اساس نام بیزینس
                if (business_name) {
                    //console.log(busines_name)
                    const escapedName = business_name.replace(/[%_]/g, '\\$&');
                    filters['business_name'] = { [this.Op.iLike]: `%${escapedName}%` };  // استفاده از iLike برای جستجوی غیرحساس به حروف بزرگ و کوچک
                }
            
                // مرتب‌سازی
                const order = [];
                switch (sort_by) {
                    case 'most_view':
                        order.push(['count_view', 'DESC']);
                        break;
                    case 'lowest_view':
                        order.push(['count_view', 'ASC']);
                        break;
                    case 'most_comment':
                        order.push(['count_comments', 'DESC']);
                        break;
                    case 'lowest_comment':
                        order.push(['count_comments', 'ASC']);
                        break;
                    case 'most_avg_rate':
                        order.push(['avg_rate', 'DESC']);
                        break;
                    case 'lowest_avg_rate':
                        order.push(['avg_rate', 'ASC']);
                        break;
                    default:
                        order.push(['count_view', 'DESC']); // حالت پیش فرض
                        break;
                }
            
                const offs = offset ? parseInt(offset, 10) - 1 : 0;

                const businesses = await this.commonRepository.getBusinessesList(filters, order, offs);
                
                const formatted = businesses.map(business => ({
                    business_id: business.business_id,
                    business_name: business.business_name,
                    business_owner: business.business_owner,
                    business_city: business.city.city_name,
                    business_categories: business.Categories.map(cat => cat.category_name),
                    business_views: business.business_stat.count_view,
                    business_comments: business.business_stat.count_comments,
                    business_avg_rate: business.business_stat.avg_rate
                }));

                
                return {
                    result: true,
                    message: formatted
                }

            } catch (err) {
                return {
                    result: false,
                    message: `${err}`
                };
            }
        }
        
    }
}

module.exports = GetBusinessesListUseCase;