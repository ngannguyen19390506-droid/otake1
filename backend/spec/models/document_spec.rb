# == Schema Information
#
# Table name: documents
#
#  id         :bigint           not null, primary key
#  files      :json
#  created_at :datetime         not null
#  updated_at :datetime         not null
#  receipt_id :integer
#
require 'rails_helper'

RSpec.describe Document, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
