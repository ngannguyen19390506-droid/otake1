# == Schema Information
#
# Table name: districts
#
#  id         :bigint           not null, primary key
#  name       :string           not null
#  created_at :datetime         not null
#  updated_at :datetime         not null
#
class District < ApplicationRecord
  include ApiCommon

  has_many :cities, dependent: :destroy
  has_many :addresses, through: :cities
end
