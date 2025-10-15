# https://gb.ru/lessons/459572/homework task 2
#!/usr/bin/env bash
set -euo pipefail

usage() {
    echo "Usage: $0 <source_directory>" >&2
    exit 1
}

if [ "$#" -ne 1 ]; then
    usage
fi

src_dir="$1"

if [ ! -d "$src_dir" ]; then
    echo "Error: directory '$src_dir' does not exist." >&2
    exit 2
fi

shopt -s nullglob

for filepath in "$src_dir"/*; do
    [ -f "$filepath" ] || continue

    owner=$(stat -f %Su -- "$filepath" 2>/dev/null || true)
    if [ -z "${owner:-}" ]; then
        echo "Warning: cannot determine owner for '$filepath', skipping" >&2
        continue
    fi

    dest_dir="$src_dir/$owner"
    mkdir -p -- "$dest_dir"

    base=$(basename -- "$filepath")
    dest="$dest_dir/$base"

    cp -p -- "$filepath" "$dest"

    if id "$owner" >/dev/null 2>&1; then
        chown "$owner" "$dest" || true
    else
        echo "Warning: user '$owner' not found on this system; ownership unchanged for '$dest'" >&2
    fi
done

echo "Owner-based sorting complete in '$src_dir'."


