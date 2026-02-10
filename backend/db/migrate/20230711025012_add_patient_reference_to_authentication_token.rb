class AddPatientReferenceToAuthenticationToken < ActiveRecord::Migration[7.0]
  def change
    add_reference :authentication_tokens, :patient, foreign_key: true
  end
end
