# == Schema Information
#
# Table name: mention_notifications
#
#  id              :bigint           not null, primary key
#  mention_type    :string
#  name            :string
#  created_at      :datetime         not null
#  updated_at      :datetime         not null
#  m_id            :integer
#  notification_id :integer
#
require 'rails_helper'

RSpec.describe MentionNotification, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
