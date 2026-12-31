#!/bin/bash
# Double-click to start a new post.
cd "$(dirname "$0")" || exit 1

read -r -p "Title: " title
[ -z "$title" ] && echo "A title is needed." && exit 1

echo "Category:"
categories=()
while IFS= read -r line; do categories+=("$line"); done < <(perl -0ne '
  # The list under the "category" field in .pages.yml, written as [A, B] or as one "- A" per line
  if (/- name: category\n.*?values:\s*(\[.*?\]|\n( *)- [^\n]+(?:\n\2- [^\n]+)*)/s) {
    my $v = $1; my @v = $v =~ /^\[/ ? split(/,/, substr($v, 1, -1)) : $v =~ /- ([^\n]+)/g;
    for (@v) { s/^\s+|\s+$//g; s/^(["\x27])(.*)\1$/$2/; print "$_\n" }
  }' .pages.yml)
select category in "${categories[@]}"; do [ -n "$category" ] && break; done
[ -z "$category" ] && exit 1

slug=$(printf '%s' "$title" | tr '[:upper:]' '[:lower:]' | LC_ALL=C sed -E "s/['’]//g; s/[^a-z0-9]+/-/g; s/^-+//; s/-+$//")
[ -z "$slug" ] && slug="post-$(date +%H%M%S)"
file="_posts/$(date +%F)-$slug.md"
[ -e "$file" ] && echo "$file already exists." && exit 1

T="$title" C="$category" D="$(date +%F)" perl -pe '
  BEGIN { $t = $ENV{T}; $t =~ s/(["\\])/\\$1/g }
  s/"TITLE"/"$t"/; s/^date: DATE/date: $ENV{D}/; s/^category: CATEGORY/category: $ENV{C}/
' post-template.md > "$file"
echo "Created $file"

if [ -d "/Applications/Visual Studio Code.app" ]; then open -a "Visual Studio Code" . "$file"; else open "$file"; fi
