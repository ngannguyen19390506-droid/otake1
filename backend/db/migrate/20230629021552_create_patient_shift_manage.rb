class CreatePatientShiftManage < ActiveRecord::Migration[7.0]
  def change
    create_table :patient_shift_manages do |t|
      t.references :patient, null: false, foreign_key: true
      t.references :shift,   null: false, foreign_key: { to_table: :shift_managements }

      t.timestamps
    end
  end
end

