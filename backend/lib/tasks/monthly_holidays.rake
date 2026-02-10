namespace :monthly_holidays do
  task update_status_and_create_missing: :environment do
    staffs = NursingStaff.active

    staffs.find_in_batches(batch_size: 100) do |batch|
      batch.each do |staff|
        year_month = Date.current.at_beginning_of_month.next_month.strftime('%Y/%m')
        monthly_holidays = staff.monthly_holidays.find_or_initialize_by(year_month: year_month)
        monthly_holidays.update(status: 'sent', confirmed_by_staff: true)
      end
    end
  end

  task update_status_confirmed_by_staff: :environment do
    year_month = Date.current.next_month.strftime('%Y/%m')
    MonthlyHoliday.where(year_month: year_month).update_all(confirmed_by_staff: true, confirmed_by_admin: true)
  end
end
