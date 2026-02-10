namespace :db do
  task update_change_history: :environment do
    note_keys = ['Translation missing: ja.attribute_description.nursing_care_plan.note',
                 'Translation missing: ja.attribute_description.disability_care_plan.note']
    change_attr_values = NursingStaff.employment_types.keys + Patient.statuses.keys

    contact_relatives_values = ['contact_relatives.first.id', 'contact_relatives.first.nurse_id', 'contact_relatives.second.id', 'contact_relatives.second.nurse_id']

    ChangeHistory.where(changed_attribute: 'employment_type')&.update_all(changed_attribute: 'ステータス')
    ChangeHistory.where(changed_attribute: note_keys)&.update_all(changed_attribute: '指示書')

    change_histories = ChangeHistory.where(before_change: change_attr_values)
                                    .or(ChangeHistory.where(after_change: change_attr_values))
    change_histories.each do |change_history|
      before_value = match_changed(change_history.before_change)
      after_value = match_changed(change_history.after_change)
      change_history.update(before_change: before_value, after_change: after_value)
    end

    contact_relatives = ChangeHistory.where(changed_attribute: contact_relatives_values)
    contact_relatives.each do |contact_relative|
      changed_attribute = match_changed(contact_relative.changed_attribute)
      contact_relative.update(changed_attribute: changed_attribute)
    end
  end

  def match_changed attr_name
    attributes = {
      'full_time' => '社員',
      'part_time_1' => 'パート1',
      'part_time_2' => 'パート2',
      'undecided' => '未定',
      'using' => '利用中',
      'pause' => '一時停止',
      'suspended' => '利用停止',
      'contact_relatives.first.id' => '緊急連絡先①のID',
      'contact_relatives.first.nurse_id' => '担当ID',
      'contact_relatives.second.id' => '緊急連絡先②のID',
      'contact_relatives.second.nurse_id' => '担当ID'
    }
    attributes[attr_name] || attr_name
  end
end