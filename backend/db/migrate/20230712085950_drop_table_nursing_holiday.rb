class DropTableNursingHoliday < ActiveRecord::Migration[7.0]
  def change
    drop_table :nursing_holidays
  end
end
