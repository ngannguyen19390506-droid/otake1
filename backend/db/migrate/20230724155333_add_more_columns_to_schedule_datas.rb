class AddMoreColumnsToScheduleDatas < ActiveRecord::Migration[7.0]
  def change
    add_column :schedule_dates, :nurse_id, :bigint, index: true
    add_column :schedule_dates, :start_time, :time
    add_column :schedule_dates, :end_time, :time
    add_column :schedule_dates, :status, :integer, default: 0
  end
end
