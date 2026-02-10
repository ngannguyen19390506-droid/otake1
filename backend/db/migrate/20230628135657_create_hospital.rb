class CreateHospital < ActiveRecord::Migration[7.0]
  def change
    create_table :hospitals do |t|
      t.string :name,                null: false
      t.string :clinical_department, null: false
      t.string :phone,               null: false
      t.string :address,             null: false

      t.timestamps
    end
  end
end
