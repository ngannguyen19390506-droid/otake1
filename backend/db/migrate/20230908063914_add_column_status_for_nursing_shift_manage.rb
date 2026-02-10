class AddColumnStatusForNursingShiftManage < ActiveRecord::Migration[7.0]
  def change
    add_column :nursing_shift_manages, :status, :integer, default: 0
  end
end
