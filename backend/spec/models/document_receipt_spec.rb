# == Schema Information
#
# Table name: document_receipts
#
#  id         :bigint           not null, primary key
#  files      :text
#  created_at :datetime         not null
#  updated_at :datetime         not null
#  receipt_id :integer
#
require 'rails_helper'

RSpec.describe DocumentReceipt, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
