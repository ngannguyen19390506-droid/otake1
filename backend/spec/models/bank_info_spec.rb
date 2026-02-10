# == Schema Information
#
# Table name: bank_infos
#
#  id             :bigint           not null, primary key
#  bank_code      :string
#  bank_name      :string
#  bank_name_kana :string
#  formal_name    :string
#  created_at     :datetime         not null
#  updated_at     :datetime         not null
#
require 'rails_helper'

RSpec.describe BankInfo, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
