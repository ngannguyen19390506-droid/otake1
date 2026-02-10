class ChangeCodeToNullInRoom < ActiveRecord::Migration[7.0]
  def change
    change_column_null :rooms, :code, true
  end
end
