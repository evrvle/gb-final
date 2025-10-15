# https://gb.ru/lessons/459572/homework task 1
#!/usr/bin/env bash
set -euo pipefail

usage() {
    echo "Usage: $0 <directory>" >&2
    exit 1
}

if [ "$#" -ne 1 ]; then
    usage
fi

target_dir="$1"

if [ ! -d "$target_dir" ]; then
    echo "Error: directory '$target_dir' does not exist." >&2
    exit 2
fi

shopt -s nullglob

to_delete=(
    "$target_dir"/*.bak
    "$target_dir"/*.tmp
    "$target_dir"/*.backup
)

if [ ${#to_delete[@]} -gt 0 ]; then
    rm -f -- "${to_delete[@]}"
fi

echo "Cleanup complete in '$target_dir'."


