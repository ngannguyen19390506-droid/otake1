module V1
  module Staff
    class EvalueOneApi < V1::AppApi
      before { authenticate!(NursingStaff, :nurse_code) }

      namespace :staff do
        resources :evalue_ones do
          desc 'get api/v1/staff/evalue_ones',
               headers: {
                 'Authorization' => {
                   description: 'Ex: Bearer [your_token]',
                   required: true
                 }
               }
          params do
            optional :page, type: Integer
            optional :per_page, type: Integer, default: 10
            requires :patient_id, type: Integer, message: I18n.t('evalue_one.error.validate.blank')
          end
          get do
            page = (params[:page].presence || 1).to_i
            patient = Patient.find_by(id: params[:patient_id])
            return error!({ 'messages': I18n.t('errors.messages.not_found') }, NOT_FOUND) if patient.blank?

            @evalue_ones = patient.evalue_ones.order(created_date: :desc).page(page).per(params[:per_page])
            return error!({ 'messages': I18n.t('errors.messages.not_found') }, NOT_FOUND) if @evalue_ones.blank?
            present :page, page
            present :total_items, @evalue_ones.total_count
            present :total_pages, @evalue_ones.total_pages
            present :evalue_ones, @evalue_ones
          end

          desc 'GET api/v1/staff/evalue_ones/:id'
          params do
          end
          get '/:id' do
            evalue_one = EvalueOne.find_by(id: params[:id])
            return error!({ 'messages': I18n.t('errors.messages.not_found') }, NOT_FOUND) if evalue_one.blank?

            present evalue_one
          end
        end
      end
    end
  end
end
