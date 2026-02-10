namespace :nursing_care_histories do
  task update_time: :environment do
    puts "START UPDATING UPDATED_TIME FIELD..."
    start_time = Time.current
    nursing_care_histories = NursingCareHistory.where(updated_time: nil)

    if nursing_care_histories.present?
      nursing_care_histories.each do |nursing_care|
        schedule_date = nursing_care.schedule_date
        next if schedule_date.blank?

        updated_time = if schedule_date.end_time_format.present?
                         date = schedule_date.date.strftime("%Y/%m/%d")
                         date + " " + (Time.parse(schedule_date.end_time_format) - 1.minute).strftime("%H:%M")
                       else
                         nil
                       end
        nursing_care.update_columns(updated_time: updated_time)
      end
    end

    puts "DONE."
    end_time = Time.current
    puts "Runtime: #{end_time - start_time}s"
  end
end