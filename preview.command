#!/bin/bash
# Double-click to see the blog on this Mac before uploading it. Close the window to stop.
cd "$(dirname "$0")" || exit 1

for ruby in /opt/homebrew/opt/ruby@3.3/bin /usr/local/opt/ruby@3.3/bin; do
  [ -d "$ruby" ] && PATH="$ruby:$PATH"
done
if ! ruby -e 'exit RUBY_VERSION >= "3.0"' 2>/dev/null; then
  echo "One thing to install first. Run this in Terminal, then open preview again:"
  echo "  brew install ruby@3.3"
  echo "If there is no brew yet, get it from https://brew.sh"
  exit 1
fi

# Tools and the built pages stay out of this folder, so iCloud does not sync them.
export BUNDLE_PATH="$HOME/Library/Caches/mortals-preview/gems" LANG=en_US.UTF-8
command -v bundle >/dev/null || gem install bundler
bundle check >/dev/null 2>&1 || bundle install || exit 1
(sleep 4; open "http://localhost:4000/mortals/") &
bundle exec jekyll serve --livereload --destination "$HOME/Library/Caches/mortals-preview/site"
