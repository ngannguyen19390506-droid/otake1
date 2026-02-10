class AddIsEditableToNotifications < ActiveRecord::Migration[7.0]
  def change
    add_column :notifications, :is_editable, :boolean, default: true
  end
end
