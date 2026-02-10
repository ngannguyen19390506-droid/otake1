namespace :notifications do
  task apply_parent_id: :environment do
    @notifications = Notification.where(level: 1)
    @notifications = @notifications.map do |notification|
      render_notifications(notification.id, notification.level + 1, notification.id)
    end
  end

  def render_notifications(id, level, parent_id)
    notifications = Notification.by_level(level, id)
    notifications.update_all(parent_id: parent_id)
    notifications.map do |notification|
      render_notifications(notification.id, notification.level + 1, parent_id)
    end
  end
end