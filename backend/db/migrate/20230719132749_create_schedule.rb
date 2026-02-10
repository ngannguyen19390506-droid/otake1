class CreateSchedule < ActiveRecord::Migration[7.0]
  def change
    create_table :schedules do |t|
      t.references :nursing_care, null: false, foreign_key: { to_table: :nursing_care_plans }
      t.references :service,      null: false, foreign_key: true
      t.references :service_type, null: false, foreign_key: true
      t.references :nurse, foreign_key: { to_table: :nursing_staffs }
      t.time       :start_time, null: false
      t.time       :end_time, null: false
      t.integer    :total_number_of_times, null: false

      t.timestamps
    end
  end
end
