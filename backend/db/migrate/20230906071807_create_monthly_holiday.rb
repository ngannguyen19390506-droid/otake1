class CreateMonthlyHoliday < ActiveRecord::Migration[7.0]
  def change
    create_table :monthly_holidays do |t|
      t.references :nurse,  null: false, foreign_key: { to_table: :nursing_staffs }
      t.string :year_month, null: false
      t.integer :status,    null: false

      t.timestamps
    end
  end
end
