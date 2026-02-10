module V1
  module AdminHomeSystem
    class MessageNotificationSerializer < ActiveModel::Serializer
      attributes :id, :receiver_id, :receiver_type, :sender_id, :sender_type, :created_at,
                 :sender, :receiver, :read_at, :notification_room_id

      def created_at
        object.created_at.strftime('%Y/%m/%d %H:%M')
      end

      def receiver
        object.receiver_type.constantize.find_by_id(object.receiver_id)&.attributes&.except("encrypted_password")
      end

      def sender
        object.sender_type.constantize.find_by_id(object.sender_id)&.attributes&.except("encrypted_password")
      end

      def is_sender
        object.sender_id == current_uid
      end

      def current_uid
        @instance_options[:params][:current_uid]
      end
    end
  end
end