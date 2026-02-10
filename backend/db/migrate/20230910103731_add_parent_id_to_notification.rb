class AddParentIdToNotification < ActiveRecord::Migration[7.0]
  def change
    add_column :notifications, :parent_id, :integer
  end
end
