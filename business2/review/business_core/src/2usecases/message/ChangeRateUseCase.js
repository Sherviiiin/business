// src/2usecases/message/ChangeRateUseCase.js
class ChangeRateUseCase {
    constructor(messageRepository) {
        this.messageRepository = messageRepository;
    }

    async execute(data) {
        //console.log("STEP 0")
        if (!data.business_id) {
            console.error("Invalid business_id");
            return false;
        } else if (!data.rate_type) {
            console.error("Invalid rate_type");
            return false;
        } else if (![0, 1, 2].includes(data.op_type)) {
            console.error("Invalid operation type");
            return false;
        }

        try {

            const rate_stat = await this.messageRepository.rateUpdates(data.business_id);

            if (!rate_stat){
                console.error("Record does NOT exist");
                return false;
            }

            var new_avg;
            var new_all_rates;
            var avg = rate_stat.avg_rate;
            var all_rates_count = rate_stat.count_all_rates;
            if (data.op_type == 1){
                // محاسبه میانگین جدید امتیازات
                //avg = avg * all_rates_count
                //avg = avg + data.rate_type
                //new_all_rates = all_rates_count + 1
                //new_avg = avg / new_all_rates
                avg = avg * all_rates_count + data.rate_type;
                new_all_rates = all_rates_count + 1;
                new_avg = parseFloat((avg / new_all_rates).toFixed(1));

                // ذخیره سازی نتایج
                rate_stat.avg_rate = new_avg
                rate_stat.count_all_rates = new_all_rates
                await rate_stat.save();

                await this.messageRepository.increaseRateTypeCount(data.business_id, data.rate_type)

            } else if (data.op_type == 0){
                // محاسبه میانگین جدید امتیازات
                //avg = avg * all_rates_count
                //avg = avg - data.rate_type
                //new_all_rates = all_rates_count - 1
                //new_avg = avg / new_all_rates
                if (all_rates_count <= 1) {
                    rate_stat.avg_rate = 0;
                    rate_stat.count_all_rates = 0;
                } else {
                    avg = avg * all_rates_count - data.rate_type;
                    new_all_rates = all_rates_count - 1;
                    new_avg = parseFloat((avg / new_all_rates).toFixed(1));
                    
                    rate_stat.avg_rate = new_avg;
                    rate_stat.count_all_rates = new_all_rates;
                }

                // ذخیره سازی نتایج
                //rate_stat.avg_rate = new_avg
                //rate_stat.count_all_rates = new_all_rates
                await rate_stat.save();

                await this.messageRepository.decreaseRateTypeCount(data.business_id, data.rate_type)
            } else if (data.op_type == 2){
                // محاسبه میانگین جدید امتیازات
                avg = avg * all_rates_count - data.rate_type + data.new_rate_type;
                //new_all_rates = all_rates_count + 1;
                new_avg = parseFloat((avg / all_rates_count).toFixed(1));

                // ذخیره سازی نتایج
                rate_stat.avg_rate = new_avg
                //rate_stat.count_all_rates = new_all_rates
                await rate_stat.save();

                await this.messageRepository.decreaseRateTypeCount(data.business_id, data.rate_type)
                await this.messageRepository.increaseRateTypeCount(data.business_id, data.new_rate_type)

            }


            return true;

        } catch (err) {
            console.error("Error increase/decrease Rate count in Repository", err.message);
            return false;
        }

    }
}

module.exports = ChangeRateUseCase;