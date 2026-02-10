class AddPreviousDataToShiftManagement < ActiveRecord::Migration[7.0]
  def change
    add_column :shift_managements, :previous_data, :json
  end
end
