class AddStatusToShiftManagement < ActiveRecord::Migration[7.0]
  def change
    add_column :shift_managements, :status, :integer, default: 0
  end
end
