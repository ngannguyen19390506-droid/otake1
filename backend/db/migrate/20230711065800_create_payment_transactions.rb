class CreatePaymentTransactions < ActiveRecord::Migration[7.0]
  def change
    create_table :payment_transactions do |t|
      t.references :payment,                   null: false, foreign_key: true
      t.decimal     :amount,                  null: false
      t.timestamps
    end
  end
end
