class ChangeReadAtCanNullInMessage < ActiveRecord::Migration[7.0]
  def change
    change_column_null :messages, :read_at, true
  end
end
