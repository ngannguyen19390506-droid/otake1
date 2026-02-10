namespace :db do
  task update_system_profile: :environment do
    profile = SystemManagementProfile.first
    profile.update(fax: nil, business_number: nil,
                   grade_registration: nil, rate_registration: nil)
  end
end