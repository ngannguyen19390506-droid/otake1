namespace :db do
  task update_change_time: :environment do
    change_histories = NursingCareHistoryChange.where(updated_time: nil)
    change_histories.each do |history|
      updated_time = history.nursing_care_history.updated_time
      next if updated_time.blank?

      history.update(updated_time: updated_time)
    end
  end
end