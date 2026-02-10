class AddUserNameToUserAdmin < ActiveRecord::Migration[7.0]
  def change
    add_column :user_admins, :user_name, :string, nulse: false
  end
end
