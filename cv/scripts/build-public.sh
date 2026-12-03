#!/usr/bin/env bash
# Builds the website copy of the academic CV (no private contact details)
# into public/cv/, then restores the private generated sources.
set -euo pipefail

CV_ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
PUBLIC_DIR="$CV_ROOT/../public/cv"

CV_PUBLIC=1 node "$CV_ROOT/scripts/generate.mjs"
mkdir -p "$CV_ROOT/.build/public" "$PUBLIC_DIR"
(
  cd "$CV_ROOT/academic"
  latexmk -pdf -interaction=nonstopmode -halt-on-error \
    -outdir="$CV_ROOT/.build/public" academic.tex
)
cp "$CV_ROOT/.build/public/academic.pdf" \
  "$PUBLIC_DIR/Jiaxiang_Liu_Academic_CV.pdf"
node "$CV_ROOT/scripts/generate.mjs"

echo "Published academic CV to public/cv/Jiaxiang_Liu_Academic_CV.pdf"
