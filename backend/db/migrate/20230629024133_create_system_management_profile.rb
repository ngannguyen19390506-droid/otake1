class CreateSystemManagementProfile < ActiveRecord::Migration[7.0]
  def change
    create_table :system_management_profiles do |t|
      t.string :facility_name, null: false
      t.string :zipcode,       null: false
      t.string :state,         null: false
      t.string :city,          null: false
      t.string :street,        null: false
      t.string :house_no,      null: false

      t.timestamps
    end
  end
end
