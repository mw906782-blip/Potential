
from pathlib import Path
from PIL import Image, ImageOps
import shutil

# Original image folder
source_folder = Path(__file__).parent

# New optimized image folder
output_folder = source_folder.parent / "OptimizedImages"
output_folder.mkdir(exist_ok=True)

supported_formats = {".png", ".jpg", ".jpeg", ".webp"}

original_total = 0
optimized_total = 0

print("\nStarting image optimization...\n")

for image_path in source_folder.iterdir():

    if not image_path.is_file():
        continue

    extension = image_path.suffix.lower()

    if extension not in supported_formats:
        continue

    # Avoid converting the script itself or unrelated files
    if image_path.stem == "optimize_images":
        continue

    output_name = image_path.stem + ".webp"
    output_path = output_folder / output_name

    # Avoid overwriting if two images have the same filename
    if output_path.exists():
        output_name = image_path.stem + "_" + extension[1:] + ".webp"
        output_path = output_folder / output_name

    original_size = image_path.stat().st_size

    try:
        if extension == ".webp":
            shutil.copy2(image_path, output_path)
        else:
            with Image.open(image_path) as image:
                image = ImageOps.exif_transpose(image)

                if image.mode not in ("RGB", "RGBA"):
                    if "A" in image.getbands():
                        image = image.convert("RGBA")
                    else:
                        image = image.convert("RGB")

                image.save(
                    output_path,
                    "WEBP",
                    quality=85,
                    method=6,
                    alpha_quality=100
                )

        optimized_size = output_path.stat().st_size

        original_total += original_size
        optimized_total += optimized_size

        print(f"Done: {image_path.name}")
        print(f"  Original:  {original_size / 1024:.1f} KB")
        print(f"  Optimized: {optimized_size / 1024:.1f} KB\n")

    except Exception as error:
        print(f"Could not process {image_path.name}: {error}\n")

print("--------------------------------")
print("IMAGE OPTIMIZATION COMPLETED")
print("--------------------------------")

print(f"Original total:  {original_total / 1024 / 1024:.2f} MB")
print(f"Optimized total: {optimized_total / 1024 / 1024:.2f} MB")

if original_total > 0:
    reduction = (1 - optimized_total / original_total) * 100
    print(f"Size reduction: {reduction:.1f}%")

print(f"\nOptimized images saved in:\n{output_folder}")
