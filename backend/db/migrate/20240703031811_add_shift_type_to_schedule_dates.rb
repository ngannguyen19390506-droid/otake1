class AddShiftTypeToScheduleDates < ActiveRecord::Migration[7.0]
  def change
    add_column :schedule_dates, :shift_type, :string
  end
end
