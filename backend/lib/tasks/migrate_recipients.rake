namespace :db do
  task migrate_recipient_content: :environment do
    Recipient.all.each do |recipient|
      next if ['serviceHomeVisitNursingCare', 'inHomeCare'].include?(recipient.service_content)

      recipient.update(service_content: 'inHomeCare')
    end
  end
end