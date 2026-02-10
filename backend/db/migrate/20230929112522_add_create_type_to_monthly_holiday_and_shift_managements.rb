class AddCreateTypeToMonthlyHolidayAndShiftManagements < ActiveRecord::Migration[7.0]
  def change
    add_column :monthly_holidays, :create_type, :integer
    add_column :shift_managements, :create_type, :integer
  end
end
