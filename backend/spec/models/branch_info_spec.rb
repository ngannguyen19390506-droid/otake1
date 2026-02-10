# == Schema Information
#
# Table name: branch_infos
#
#  id               :bigint           not null, primary key
#  branch_code      :string
#  branch_name      :string
#  branch_name_kana :string
#  created_at       :datetime         not null
#  updated_at       :datetime         not null
#  bank_info_id     :integer
#
require 'rails_helper'

RSpec.describe BranchInfo, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
