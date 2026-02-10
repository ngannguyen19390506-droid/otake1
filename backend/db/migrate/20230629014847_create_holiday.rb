class CreateHoliday < ActiveRecord::Migration[7.0]
  def change
    create_table :holidays do |t|
      t.date   :start_date, null: false
      t.date   :end_date,   null: false
      t.string :content,    null: false
      t.string :registered, null: false

      t.timestamps
    end
  end
end
