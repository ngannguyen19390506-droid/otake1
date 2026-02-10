class CreateNotification < ActiveRecord::Migration[7.0]
  def change
    create_table :notifications do |t|
      t.references :nurse,       null: false, foreign_key: { to_table: :nursing_staffs }
      t.references :patient,     null: false, foreign_key: true
      t.string     :content,     null: false
      t.string     :poster,      null: false
      t.integer    :notify_type, null: false

      t.timestamps
    end
  end
end

