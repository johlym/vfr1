#!/bin/bash

vips dzsave input.tif out_tiles \
  --layout google \
  --tile-size 128 \
  --overlap 0 \
  --background 255 \
  --skip-blanks -1 \
  --suffix ".jpg[Q=85,optimize-coding,strip]"