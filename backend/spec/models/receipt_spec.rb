# == Schema Information
#
# Table name: receipts
#
#  id                 :bigint           not null, primary key
#  memo               :text
#  price              :integer
#  created_at         :datetime         not null
#  updated_at         :datetime         not null
#  patient_receipt_id :integer
#
require 'rails_helper'

RSpec.describe Receipt, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
