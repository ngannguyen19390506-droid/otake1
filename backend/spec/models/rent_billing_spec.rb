# == Schema Information
#
# Table name: rent_billings
#
#  id           :bigint           not null, primary key
#  food_cost    :bigint
#  living_cost  :bigint
#  refund_cost  :bigint
#  rent_cost    :bigint
#  utility_cost :bigint
#  year_month   :string
#  created_at   :datetime         not null
#  updated_at   :datetime         not null
#  patient_id   :integer
#
require 'rails_helper'

RSpec.describe RentBilling, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
