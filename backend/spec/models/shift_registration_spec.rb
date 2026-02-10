# == Schema Information
#
# Table name: shift_registrations
#
#  id         :bigint           not null, primary key
#  date       :date
#  note       :text
#  shift_type :integer
#  created_at :datetime         not null
#  updated_at :datetime         not null
#  nurse_id   :string
#
require 'rails_helper'

RSpec.describe ShiftRegistration, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
