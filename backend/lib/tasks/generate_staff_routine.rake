namespace :staff do
  task generate_routines: :environment do
    current_year_month = Time.current.strftime("%Y/%m")
    next_month = (Time.current.beginning_of_month + 1.month).strftime("%Y/%m")
    next_two_month = (Time.current.beginning_of_month + 2.month).strftime("%Y/%m")
    [current_year_month, next_month, next_two_month].each do |year_month|
      start_month = year_month.to_date.beginning_of_month
      end_month = start_month.end_of_month

      staffs = NursingStaff.active
      staffs.each do |staff|
        nursing_schedules = staff.nursing_schedules.where(date: start_month..end_month)
        next if nursing_schedules.present?

        staff_routines = staff.routines.pluck(:regis_day).uniq.compact
        next if staff_routines.blank?

        days = working_days_options(year_month, staff_routines, 'weekly')
        days.each do |day|
          date_format = year_month + "/#{day.to_s.rjust(2, '0')}"
          staff.nursing_schedules.create(date: date_format)
        end
      end
    end
  end

  def working_days_options(year_month, working_days, option)
    result = []
    week_split = year_month.to_date.week_split
    week_split.each_with_index do |week_days, idx|
      next if option == 'other_week' && [1, 3].include?(idx)
      next if option == 'twice_week' && [1, 2, 4, 5].include?(idx)

      week_days.each do |day|
        next if day.nil?

        day_convert = (year_month + "/#{day.to_s.rjust(2, '0')}").to_date
        result << day if working_days.include?(day_convert.wday)
      end
    end
  end
end