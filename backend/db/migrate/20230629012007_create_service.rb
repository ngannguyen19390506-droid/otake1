class CreateService < ActiveRecord::Migration[7.0]
  def change
    create_table :services do |t|
      t.string   :service_name,    null: false
      t.string   :service_content, null: false
      t.string   :service_code,    null: false

      t.timestamps
    end
  end
end
