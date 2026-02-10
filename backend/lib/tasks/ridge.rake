# frozen_string_literal: true

namespace :ridge do
  desc 'Apply database schema allow drop table put ALLOW_DROP_TABLE or allow remove column put ALLOW_REMOVE_COLUMN'
  task apply: :environment do
    ridgepole(['--apply', "--file '#{schema_file}'"])
    # ridgepole(['--apply', "--file '#{schema_file('user.')}'"])
    Rake::Task['db:schema:dump'].invoke
  end

  desc 'Export database schema'
  task export: :environment do
    ridgepole(['--export', "--split --output' #{schema_file}'"])
  end
end

private

def schema_file(absolute_name = '')
  Rails.root.join('db', absolute_name + 'Schemafile')
end

def absolute_file(absolute_name = '')
  Rails.root.join('config', absolute_name + 'database.yml')
end

def ridgepole_output(options, absolute_name = '')
  command = ['bundle exec ridgepole', "--config '#{absolute_file(absolute_name)}'"]
  puts [command + env_option + options].join(' ')
  `#{[command + env_option + options].join(' ')}`
end

def ridgepole(options, absolute_name = '')
  command = ['bundle exec ridgepole', "--config '#{absolute_file(absolute_name)}'"]
  puts [command + env_option + options].join(' ')
  system [command + env_option + options].join(' ')
end

def env_option
  op = []
  op << "--env #{ENV['RAILS_ENV']}" if ENV['RAILS_ENV'].present?
  op
end
