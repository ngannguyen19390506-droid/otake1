class AddPreviousDataToScheduleDates < ActiveRecord::Migration[7.0]
  def change
    add_column :schedule_dates, :previous_data, :json
  end
end
