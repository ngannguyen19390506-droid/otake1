class CreateChangeHistory < ActiveRecord::Migration[7.0]
  def change
    create_table :change_histories do |t|
      t.references :user_admin, null: false, foreign_key: true
      t.references :changeable, polymorphic: true, null: false
      t.string :changed_attribute, null: false
      t.text :before_change, null: false
      t.text :after_change, null: false
      t.date :date, null: false

      t.timestamps
    end
  end
end
