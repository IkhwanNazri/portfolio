Retone the skin of a Meshy GLB (used for onboarding character 2):

    python3 glbtex.py extract raw.glb tex            # tex/img0.* is the base color
    python3 skintone.py tex/img0.jpeg skin.png       # optional: r g b multipliers
    python3 glbtex.py replace raw.glb 0 skin.png fixed.glb
    npx @gltf-transform/cli optimize fixed.glb out.glb --compress draco \
      --texture-compress webp --texture-size 2048 --simplify-ratio 0.3 --simplify-error 0.0002

Default multipliers (0.67 0.54 0.47) match character 1's face colour. Needs Pillow + numpy.
