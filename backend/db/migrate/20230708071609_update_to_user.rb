class UpdateToUser < ActiveRecord::Migration[7.0]
  def change
    change_column :users, :email, :string, null: true
    remove_index :users, :email
  end
end
