#!/bin/sh
# Builds the game and publishes dist/index.html as the gh-pages branch (GitHub Pages).
set -e
npm run build
git fetch -q origin gh-pages 2>/dev/null && parent="-p $(git rev-parse FETCH_HEAD)" || parent=""
tree=$(printf '100644 blob %s\t.nojekyll\n100644 blob %s\tindex.html\n' "$(git hash-object -w --stdin </dev/null)" "$(git hash-object -w dist/index.html)" | git mktree)
git push origin "$(git commit-tree "$tree" $parent -m 'Publicera spelet'):refs/heads/gh-pages"
