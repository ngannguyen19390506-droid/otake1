# == Schema Information
#
# Table name: notification_view_logs
#
#  id              :bigint           not null, primary key
#  viewer_type     :string
#  created_at      :datetime         not null
#  updated_at      :datetime         not null
#  notification_id :bigint           not null
#  viewer_id       :integer
#
# Indexes
#
#  index_notification_view_logs_on_notification_id  (notification_id)
#
require 'rails_helper'

RSpec.describe NotificationViewLog, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
