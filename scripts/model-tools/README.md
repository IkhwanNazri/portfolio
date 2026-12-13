Retone the skin of a Meshy GLB (used for onboarding character 2):

    python3 glbtex.py extract raw.glb tex            # tex/img0.* is the base color
    python3 skintone.py tex/img0.jpeg skin.png 0.5   # strength 0..1
    python3 glbtex.py replace raw.glb 0 skin.png fixed.glb
    python3 matte.py fixed.glb fixed.glb 0.6           # remove metal/plastic shine
    npx @gltf-transform/cli optimize fixed.glb out.glb --compress draco \
      --texture-compress webp --texture-size 2048 --simplify-ratio 0.3 --simplify-error 0.0002

Strength 1 = character 1 face colour (too dark for ikhwan); 0.5 is the default. Needs Pillow + numpy.
