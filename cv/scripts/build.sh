#!/usr/bin/env bash
set -euo pipefail

CV_ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"

node "$CV_ROOT/scripts/generate.mjs"
mkdir -p "$CV_ROOT/.build/academic" "$CV_ROOT/.build/industry" \
  "$CV_ROOT/.build/industry-zh" "$CV_ROOT/output"

(
  cd "$CV_ROOT/academic"
  latexmk -pdf -interaction=nonstopmode -halt-on-error \
    -outdir="$CV_ROOT/.build/academic" academic.tex
)

(
  cd "$CV_ROOT/industry"
  TEXINPUTS="$CV_ROOT/vendor/awesome-cv:" \
    latexmk -xelatex -interaction=nonstopmode -halt-on-error \
    -outdir="$CV_ROOT/.build/industry" resume.tex
)

(
  cd "$CV_ROOT/industry-zh"
  latexmk -xelatex -interaction=nonstopmode -halt-on-error \
    -outdir="$CV_ROOT/.build/industry-zh" resume.tex
)

cp "$CV_ROOT/.build/academic/academic.pdf" \
  "$CV_ROOT/output/Jiaxiang_Liu_Academic_CV.pdf"
cp "$CV_ROOT/.build/industry/resume.pdf" \
  "$CV_ROOT/output/Jiaxiang_Liu_Resume.pdf"
cp "$CV_ROOT/.build/industry-zh/resume.pdf" \
  "$CV_ROOT/output/Jiaxiang_Liu_Resume_ZH.pdf"

echo "Built PDFs in $CV_ROOT/output"
