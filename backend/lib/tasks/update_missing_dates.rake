namespace :db do
  task update_missing_dates: :environment do
    total_patients = Patient.count
    patient_count = 1
    Patient.all.each do |patient|
      puts "Patient: #{patient_count} / #{total_patients}"
      total_schedules = patient.schedules.count
      schedule_count = 1
      patient.schedules.each do |schedule|
        puts "Schedule: #{schedule_count} / #{total_schedules}"
        working_days = schedule.schedule_routines.pluck(:regis_day)
        frequency = schedule.frequency
        year_month = schedule.care_plan.year_month
        days = working_days_options(year_month, working_days, frequency)

        schedule_date_params = { start_time: schedule.start_time, end_time: schedule.end_time, shift_dates: [], shift_type: schedule.shift_type }

        start_time_format = convert_time(schedule.start_time)
        end_time_format = convert_time(schedule.end_time)

        schedule_date_params.merge!({ start_time_format: start_time_format, end_time_format: end_time_format })

        start_month = year_month.to_date.beginning_of_month
        end_month = start_month.end_of_month
        schedule_dates = schedule.schedule_dates.joins(:nursing_care_history)
                                 .where(date: start_month..end_month)

        schedule_dates_has_history = schedule_dates.where.not(nursing_care_history: { nurse_id: nil })
                                                   .pluck(:date)

        days.each do |day|
          date_format = year_month + "/#{day.to_s.rjust(2, '0')}"
          next if schedule_dates_has_history.include?(date_format.to_date)

          schedule_date_params[:shift_dates] << date_format
        end

        create_schedule_date(schedule.id, schedule_date_params, schedule_dates)
        schedule_count += 1
      end
      patient_count += 1
    end
  end

  def working_days_options(year_month, working_days, option)
    result = []
    first_idx = 0
    is_first_week = false
    week_split = year_month.to_date.week_split
    week_split.each_with_index do |week_days, idx|
      week_days.each do |day|
        next if day.nil? || is_first_week

        day_convert = (year_month + "/#{day.to_s.rjust(2, '0')}").to_date
        if working_days.include?(day_convert.wday)
          is_first_week = true
          first_idx = idx
        end
      end
    end

    week_split.each_with_index do |week_days, idx|
      next if option == 'other_week' && [first_idx + 1, first_idx + 3].include?(idx)
      twice_week_options = [first_idx + 1, first_idx + 2, first_idx + 4, first_idx + 5]
      next if option == 'twice_week' && twice_week_options.include?(idx)

      week_days.each do |day|
        next if day.nil?

        day_convert = (year_month + "/#{day.to_s.rjust(2, '0')}").to_date
        result << day if working_days.include?(day_convert.wday)
      end
    end
    result
  end

  def create_schedule_date(schedule_id, schedule_params, schedule_dates)
    schedule_params[:shift_dates].each do |date|
      payload = { scheduleable_id: schedule_id,
                  date: date,
                  start_time: schedule_params[:start_time],
                  end_time: schedule_params[:end_time],
                  start_time_format: schedule_params[:start_time_format],
                  end_time_format: schedule_params[:end_time_format],
                  scheduleable_type: 'Schedule',
                  shift_type: schedule_params[:shift_type] }

      is_schedule_exist = schedule_dates.where(payload).present?
      next if is_schedule_exist

      schedule_date = ScheduleDate.new(payload)

      if schedule_date.save
        create_schedule_history_skip_validates(schedule_date.id, schedule_date)
      end
    end
  end

  def create_schedule_history_skip_validates schedule_date_id, schedule_date
    schedule = schedule_date.scheduleable
    division = schedule.care_plan_type == 'NursingCarePlan' ? 'normal' : 'disability'
    updated_time = if schedule_date.end_time_format.present?
                     current_time = Time.current.strftime("%Y/%m/%d")
                     current_time + " " + (Time.parse(schedule_date.end_time_format) - 1.minute).strftime("%H:%M")
                   else
                     nil
                   end

    history = NursingCareHistory.new(schedule_date_id: schedule_date_id,
                                     patient_id: schedule.patient_id,
                                     service_id: schedule.service_id,
                                     service_type_id: schedule.service_type_id,
                                     start_time: schedule.start_time,
                                     end_time: schedule.end_time,
                                     start_time_format: schedule_date.start_time_format,
                                     end_time_format: schedule_date.end_time_format,
                                     updated_time: updated_time,
                                     division: division)
    history.save(validate: false)
  end

  def convert_time(str)
    str = str.split('T').last.split('.').first.split(':')
    "#{str[2]}:#{str[1]}"
  end
end