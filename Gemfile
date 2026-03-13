source "https://rubygems.org"

gem "aws-sdk-s3", "~> 1.216"
gem "bootsnap", "~> 1.20", require: false
gem "cssbundling-rails", "~> 1.4"
gem "jbuilder", "~> 2.14"
gem "jsbundling-rails", "~> 1.3"
gem "pg", "~> 1.1"
gem "propshaft", "~> 1.3"
gem "puma", ">= 7.1"
gem "rails", "~> 8.0"
gem "stimulus-rails", "~> 1.3"
gem "turbo-rails", "~> 2.0"

group :development, :test do
  gem "dotenv", groups: [ :development, :test ]
  gem "brakeman", require: false
  gem "debug", platforms: %i[ mri windows ], require: "debug/prelude"
  gem "rubocop-rails-omakase", require: false
end

group :development do
  gem "web-console"
end

group :test do
  gem "capybara"
  gem "selenium-webdriver"
end
