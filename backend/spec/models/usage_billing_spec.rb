# == Schema Information
#
# Table name: usage_billings
#
#  id               :bigint           not null, primary key
#  additional       :float
#  billing_amount   :float
#  exceeding_amount :float
#  invoice_type     :integer
#  other_charge     :float
#  subsidy_amount   :float
#  year_month       :string
#  created_at       :datetime         not null
#  updated_at       :datetime         not null
#  patient_id       :integer
#
require 'rails_helper'

RSpec.describe UsageBilling, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
