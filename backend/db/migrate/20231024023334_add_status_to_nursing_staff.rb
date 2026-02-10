class AddStatusToNursingStaff < ActiveRecord::Migration[7.0]
  def change
    add_column :nursing_staffs, :status, :integer
  end
end
