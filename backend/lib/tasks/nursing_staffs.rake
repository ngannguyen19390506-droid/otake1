namespace :nursing_staffs do
  task update_nurse_code: :environment do
    ActiveRecord::Base.transaction do
      staffs = NursingStaff.all
      staffs.each do |staff|
        nurse_code = staff.nurse_code.slice(0, 4) + staff.telephone_number.slice(-4, 4)
        staff.update_columns(nurse_code: nurse_code)
      end
    rescue StandardError => e
      e
    end
  end

  task update_status: :environment do
    ActiveRecord::Base.transaction do
      staffs = NursingStaff.includes(:degree).all
      staffs.each do |staff|
        status = staff.degree&.status || 'on_leave'
        staff.update_columns(status: status)
      end
    rescue StandardError => e
      e
    end
  end
end
