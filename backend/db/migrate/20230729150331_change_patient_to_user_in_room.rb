class ChangePatientToUserInRoom < ActiveRecord::Migration[7.0]
  def change   
    remove_foreign_key :rooms, column: :patient_id
    remove_reference   :rooms, :patient
    add_reference :rooms, :user, null: false, foreign_key: true  
  end
end
