class CreateServiceShiftManage < ActiveRecord::Migration[7.0]
  def change
    create_table :service_shift_manages do |t|
      t.references :shift,   null: false, foreign_key: { to_table: :shift_managements }
      t.references :service, null: false, foreign_key: true

      t.timestamps
    end
  end
end
