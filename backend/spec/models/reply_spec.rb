# == Schema Information
#
# Table name: replies
#
#  id              :bigint           not null, primary key
#  content         :text
#  notifiable_type :string           not null
#  created_at      :datetime         not null
#  updated_at      :datetime         not null
#  notifiable_id   :bigint           not null
#  parent_id       :bigint
#  receiver_id     :integer
#
# Indexes
#
#  index_replies_on_notifiable  (notifiable_type,notifiable_id)
#  index_replies_on_parent_id   (parent_id)
#
# Foreign Keys
#
#  fk_rails_...  (parent_id => replies.id)
#
require 'rails_helper'

RSpec.describe Reply, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
