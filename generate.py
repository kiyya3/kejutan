import math
import os


def build_sun_svg(output_path="sun_motion.svg", theme="riska"):
    """Membentuk SVG matahari kawaii dan animasi geraknya secara terprogram dengan Python."""
    if theme == "riska":
        core_fill = "#ffd166"
        ray_fill = "#ff9ec7"
        halo_fill = "#fff0a6"
        cheek_fill = "#ff85b3"
    else:
        core_fill = "#ffde59"
        ray_fill = "#6ba2ff"
        halo_fill = "#e3f0ff"
        cheek_fill = "#ff9ec7"

    cx, cy = 80, 80
    inner_r = 28
    outer_r = 40
    num_rays = 12
    rays_markup = []

    for i in range(num_rays):
        angle = (2 * math.pi / num_rays) * i
        x1 = cx + inner_r * math.cos(angle)
        y1 = cy + inner_r * math.sin(angle)
        x2 = cx + outer_r * math.cos(angle)
        y2 = cy + outer_r * math.sin(angle)
        rays_markup.append(
            f'      <line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" '
            f'stroke="{ray_fill}" stroke-width="4.5" stroke-linecap="round" />'
        )

    rays_str = "\n".join(rays_markup)

    svg_content = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="120" height="120" role="img" aria-label="Matahari bergerak hasil pemrograman Python">
  <style>
    .sun-orbit {{
      transform-box: fill-box;
      transform-origin: center;
      animation: sunBobAndTilt 4.2s ease-in-out infinite;
    }}
    .sun-rays-spin {{
      transform-box: fill-box;
      transform-origin: center;
      animation: raysRotate 12s linear infinite;
    }}
    @keyframes sunBobAndTilt {{
      0%, 100% {{ transform: translate(0px, 0px) rotate(-5deg); }}
      50% {{ transform: translate(6px, -7px) rotate(6deg); }}
    }}
    @keyframes raysRotate {{
      from {{ transform: rotate(0deg); }}
      to {{ transform: rotate(360deg); }}
    }}
  </style>
  <g class="sun-orbit">
    <circle cx="{cx}" cy="{cy}" r="46" fill="{halo_fill}" opacity="0.65" />
    <g class="sun-rays-spin">
{rays_str}
    </g>
    <circle cx="{cx}" cy="{cy}" r="{inner_r}" fill="{core_fill}" stroke="#ffffff" stroke-width="3" />
    <circle cx="{cx - 9}" cy="{cy - 2}" r="3.2" fill="#4b273a" />
    <circle cx="{cx + 9}" cy="{cy - 2}" r="3.2" fill="#4b273a" />
    <ellipse cx="{cx - 13}" cy="{cy + 4}" rx="4.5" ry="2.5" fill="{cheek_fill}" opacity="0.75" />
    <ellipse cx="{cx + 13}" cy="{cy + 4}" rx="4.5" ry="2.5" fill="{cheek_fill}" opacity="0.75" />
    <path d="M {cx - 6} {cy + 5} Q {cx} {cy + 11} {cx + 6} {cy + 5}" fill="none" stroke="#4b273a" stroke-width="2.6" stroke-linecap="round" />
  </g>
</svg>
"""

    base_dir = os.path.dirname(os.path.abspath(__file__))
    full_path = os.path.join(base_dir, output_path)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(svg_content)
    print(f"Berhasil membentuk matahari bergerak di: {full_path}")


if __name__ == "__main__":
    build_sun_svg("sun_motion.svg", theme="riska")