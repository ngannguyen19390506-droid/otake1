FROM ruby:3.0.0

RUN sed -i 's|http://deb.debian.org/debian|http://archive.debian.org/debian|g' /etc/apt/sources.list && \
    sed -i 's|http://security.debian.org/debian-security|http://archive.debian.org/debian-security|g' /etc/apt/sources.list && \
    echo 'Acquire::Check-Valid-Until "false";' > /etc/apt/apt.conf.d/99no-check-valid-until && \
    apt-get update -o Acquire::Check-Valid-Until=false && \
    apt-get install -y nodejs postgresql-client cron vim

RUN mkdir -p /app
WORKDIR /app
COPY Gemfile  /app/
ADD . /app

# Crontab
RUN if [ ! -d /app/log ]; then \
      mkdir /app/log; \
    fi
RUN touch /app/log/cron.log

COPY ./bin/docker-entrypoint.sh /
RUN chmod +x /docker-entrypoint.sh
ENTRYPOINT ["/docker-entrypoint.sh"]
# Expose port 3000 to the Docker host, so we can access it
# from the outside.
EXPOSE $RAILS_PORT

COPY ./bin/docker_start.sh /app/bin/docker_start.sh
RUN chmod +x /app/bin/docker_start.sh

CMD ["/app/bin/docker_start.sh"]
