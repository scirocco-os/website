"""Generates the Torre Pali wallpapers as SVG: sunset (dark) and sunrise (dawn).

Canvas 3840x2160 (16:9). The tower, the sun and the boat stay inside the safe
area x 480-3360, y 270-1890, which survives a "cover" crop to 4:3, 16:10 and
21:9. Colours are Rosé Pine (dark) and Rosé Pine Dawn; the sea steps between
two palette tones, lighter far away and darker close by.

Usage: python3 generate.py [output directory]  (default: next to this script)
"""

import math
import sys
from pathlib import Path

WIDTH = 3840
HEIGHT = 2160
HORIZON = 1240
TOWER_BASE = 1440

# Sunset: the sun sets right behind the worn slope of the tower, which stands in
# backlight with a gold rim. The boat is a small sail far out on the water.
DARK = {
    'name': 'dark',
    'sky_top': '#191724',
    'sky_bottom': '#26233a',
    'glow': '#f6c177',
    'glow_opacity': 0.22,
    'horizon_glow': '#ebbcba',
    'horizon_glow_opacity': 0.10,
    'sun': '#f6c177',
    'sun_x': 1720,
    'sun_y': HORIZON - 150,
    'sun_radius': 250,
    'sea_far': '#393552',
    'sea_near': '#191724',
    'wave_far': '#2a273f',
    'glitter': '#f6c177',
    'tower_x': 1180,
    'tower_scale': 4.2,
    'tower': '#2a273f',
    'tower_shade': '#21202e',
    'tower_lit': None,
    'rim': '#f6c177',
    'crown': '#1f1d2e',
    'plinth': '#1f1d2e',
    'reflection': '#1f1d2e',
    'reflection_opacity': 0.6,
    'boat_x': 2860,
    'boat_y': HORIZON + 78,
    'boat_scale': 1.5,
    'mast': '#ebbcba',
    'sail': '#f6c177',
    'hull': '#eb6f92',
    'gull': '#6e6a86',
    'shadow': '#000000',
    'shadow_opacity': 0.30,
}

# Sunrise: a smaller sun higher in the sky, light sea, the tower lit from the
# front-right in soft light.
DAWN = {
    'name': 'dawn',
    'sky_top': '#faf4ed',
    'sky_bottom': '#f2e9e1',
    'glow': '#ea9d34',
    'glow_opacity': 0.14,
    'horizon_glow': '#d7827e',
    'horizon_glow_opacity': 0.08,
    'sun': '#ea9d34',
    'sun_x': 2380,
    'sun_y': HORIZON - 520,
    'sun_radius': 160,
    'sea_far': '#e9e3e1',
    'sea_near': '#b9b4be',
    'wave_far': '#dfdad9',
    'glitter': '#ea9d34',
    'tower_x': 1180,
    'tower_scale': 4.2,
    'tower': '#dfdad9',
    'tower_shade': '#cecacd',
    'tower_lit': '#f4ede8',
    'rim': None,
    'crown': '#9893a5',
    'plinth': '#9893a5',
    'reflection': '#9893a5',
    'reflection_opacity': 0.4,
    'boat_x': 2860,
    'boat_y': HORIZON + 78,
    'boat_scale': 1.5,
    'mast': '#d7827e',
    'sail': '#ea9d34',
    'hull': '#b4637a',
    'gull': '#9893a5',
    'shadow': '#575279',
    'shadow_opacity': 0.14,
}

# Wave layers from the horizon towards the viewer: top of the layer, crest height,
# wavelength, phase. They get taller, longer and further apart as they come closer.
WAVES = [
    (1620, 6, 520, 0.4),
    (1710, 10, 820, 2.0),
    (1820, 16, 1200, 3.6),
    (1950, 22, 1700, 5.1),
    (2090, 30, 2400, 1.3),
]

# Torre Pali traced from a photo, in photo pixels: x grows right, y grows down,
# the waterline (bottom of the plinth) is at y 248 and the tower spans x 157-357.
TOWER_PHOTO_LEFT = 157
TOWER_PHOTO_WIDTH = 200
TOWER_PHOTO_BASE = 248

# Left wall, nearly vertical and slightly battered, from the plinth up.
TOWER_LEFT_EDGE = [(160, 232), (161, 200), (163, 160), (165, 125), (166, 108)]
# Worn crown: rounded top-left, then the long collapsed slope down to the right.
TOWER_CROWN = [
    (166, 108), (170, 99), (180, 95), (195, 94), (215, 96), (240, 102), (262, 111),
    (282, 124), (300, 139), (318, 158), (334, 177), (347, 190), (354, 199),
]
# Lower edge of the darker crown (the overgrown top of the ruin), right to left.
TOWER_CROWN_INNER = [
    (362, 207), (348, 205), (332, 197), (316, 183), (298, 166), (280, 151), (260, 138),
    (238, 128), (214, 121), (200, 116), (192, 108), (188, 98), (186, 88),
]


def mix(color_a, color_b, amount):
    """Colour between two hex colours: amount 0 gives color_a, 1 gives color_b."""
    channels_a = [int(color_a[index:index + 2], 16) for index in (1, 3, 5)]
    channels_b = [int(color_b[index:index + 2], 16) for index in (1, 3, 5)]
    mixed = [round(a + (b - a) * amount) for a, b in zip(channels_a, channels_b)]

    return '#' + ''.join(f'{channel:02x}' for channel in mixed)


def smooth_through(points):
    """Cubic Bezier segments through points (Catmull-Rom), without the initial move."""
    segments = []

    for index in range(len(points) - 1):
        previous = points[max(index - 1, 0)]
        start = points[index]
        end = points[index + 1]
        following = points[min(index + 2, len(points) - 1)]

        control_1 = (start[0] + (end[0] - previous[0]) / 6, start[1] + (end[1] - previous[1]) / 6)
        control_2 = (end[0] - (following[0] - start[0]) / 6, end[1] - (following[1] - start[1]) / 6)

        segments.append(
            f'C {control_1[0]:.1f} {control_1[1]:.1f} {control_2[0]:.1f} {control_2[1]:.1f} '
            f'{end[0]:.1f} {end[1]:.1f}'
        )

    return ' '.join(segments)


def wave_y(x, top, height, wavelength, phase):
    angle = (x / wavelength) * 2 * math.pi + phase

    # Two harmonics so the crests are rounder than the troughs.
    return top - height * (math.sin(angle) + 0.25 * math.sin(2 * angle + 1.2))


def wave_path(top, height, wavelength, phase):
    """Closed path: a smooth wave line, filled down to the bottom edge."""
    step = 40
    points = []

    for x in range(-step, WIDTH + 2 * step, step):
        points.append(f'{x} {wave_y(x, top, height, wavelength, phase):.1f}')

    return f'M {" L ".join(points)} L {WIDTH + 2 * step} {HEIGHT} L {-step} {HEIGHT} Z'


def defs(scene):
    shadow = scene['shadow']
    opacity = scene['shadow_opacity']

    return f'''<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="{scene["sky_top"]}"/>
<stop offset="1" stop-color="{scene["sky_bottom"]}"/>
</linearGradient>
<radialGradient id="glow" cx="{scene["sun_x"]}" cy="{scene["sun_y"]}" r="1500" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="{scene["glow"]}" stop-opacity="{scene["glow_opacity"]}"/>
<stop offset="1" stop-color="{scene["glow"]}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="horizon-glow" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="{scene["horizon_glow"]}" stop-opacity="0"/>
<stop offset="1" stop-color="{scene["horizon_glow"]}" stop-opacity="{scene["horizon_glow_opacity"]}"/>
</linearGradient>
<linearGradient id="reflection-fade" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#fff" stop-opacity="1"/>
<stop offset="1" stop-color="#fff" stop-opacity="0"/>
</linearGradient>
<filter id="shadow" x="-5%" y="-20%" width="110%" height="140%">
<feDropShadow dx="0" dy="-4" stdDeviation="18" flood-color="{shadow}" flood-opacity="{opacity}"/>
</filter>
<filter id="shadow-small" x="-30%" y="-30%" width="160%" height="160%">
<feDropShadow dx="0" dy="3" stdDeviation="6" flood-color="{shadow}" flood-opacity="{opacity}"/>
</filter>
</defs>'''


def sky(scene):
    return '\n'.join([
        f'<rect width="{WIDTH}" height="{HORIZON}" fill="url(#sky)"/>',
        f'<rect y="{HORIZON - 420}" width="{WIDTH}" height="420" fill="url(#horizon-glow)"/>',
        f'<rect width="{WIDTH}" height="{HORIZON}" fill="url(#glow)"/>',
    ])


def sun(scene):
    x = scene['sun_x']
    y = scene['sun_y']
    radius = scene['sun_radius']

    # One soft ring instead of hard concentric halos; clipped at the horizon.
    return '\n'.join([
        f'<clipPath id="above-horizon"><rect width="{WIDTH}" height="{HORIZON}"/></clipPath>',
        '<g clip-path="url(#above-horizon)">',
        f'<circle cx="{x}" cy="{y}" r="{radius * 1.45:.0f}" fill="{scene["sun"]}" fill-opacity="0.12"/>',
        f'<circle cx="{x}" cy="{y}" r="{radius}" fill="{scene["sun"]}"/>',
        '</g>',
    ])


def gulls(scene):
    """Two gulls circling above the tower: one stroke each, two shallow arcs."""
    birds = [(1420, 600, 1.0), (1560, 530, 0.7)]
    strokes = []

    for x, y, scale in birds:
        span = 46 * scale
        lift = 24 * scale
        strokes.append(
            f'<path d="M {x - span:.0f} {y:.0f} q {span / 2:.0f} {-lift:.0f} {span:.0f} 0 '
            f'q {span / 2:.0f} {-lift:.0f} {span:.0f} 0" fill="none" stroke="{scene["gull"]}" '
            f'stroke-width="{9 * scale:.0f}" stroke-linecap="round" stroke-linejoin="round"/>'
        )

    return '\n'.join(strokes)


def tower_paths(scene):
    """Outline, crown and plinth of the tower, in canvas coordinates."""
    scale = scene['tower_scale']
    left = scene['tower_x'] - TOWER_PHOTO_WIDTH * scale / 2

    def to_canvas(point):
        x, y = point
        return (left + (x - TOWER_PHOTO_LEFT) * scale, TOWER_BASE - (TOWER_PHOTO_BASE - y) * scale)

    left_edge = [to_canvas(point) for point in TOWER_LEFT_EDGE]
    crown = [to_canvas(point) for point in TOWER_CROWN]
    crown_inner = [to_canvas(point) for point in TOWER_CROWN_INNER]
    right_bottom = to_canvas((355, 232))

    left_line = ' '.join(f'L {x:.1f} {y:.1f}' for x, y in left_edge[1:])
    body = (
        f'M {left_edge[0][0]:.1f} {left_edge[0][1]:.1f} {left_line} '
        f'{smooth_through(crown)} L {right_bottom[0]:.1f} {right_bottom[1]:.1f} Z'
    )

    # Drawn larger than the tower and clipped to it, so its top follows the crown exactly.
    cap_top_left = to_canvas((186, 60))
    cap_top_right = to_canvas((370, 60))
    cap = (
        f'M {cap_top_left[0]:.1f} {cap_top_left[1]:.1f} L {cap_top_right[0]:.1f} {cap_top_right[1]:.1f} '
        f'L {crown_inner[0][0]:.1f} {crown_inner[0][1]:.1f} {smooth_through(crown_inner)} Z'
    )

    plinth_top_left = to_canvas((154, 232))

    return {
        'body': body,
        'cap': cap,
        'left': left,
        'top': to_canvas((0, 80))[1],
        'shade_right': to_canvas((186, 0))[0],
        'lit_left': to_canvas((288, 0))[0],
        'plinth': (plinth_top_left[0], plinth_top_left[1], 206 * scale, (TOWER_PHOTO_BASE - 232) * scale),
    }


def tower(scene):
    paths = tower_paths(scene)
    body = paths['body']
    top = paths['top']
    left = paths['left']
    height = TOWER_BASE - top
    plinth_x, plinth_y, plinth_width, plinth_height = paths['plinth']

    # The face: body, lit side, shaded left wall and crown, all clipped to the tower outline.
    face = [
        f'<path d="{body}" fill="{scene["tower"]}"/>',
        f'<g clip-path="url(#tower-shape)">',
    ]

    if scene['tower_lit']:
        face.append(
            f'<rect x="{paths["lit_left"]:.1f}" y="{top:.1f}" width="600" height="{height:.1f}" '
            f'fill="{scene["tower_lit"]}"/>'
        )

    # The curving left wall turns away from the light.
    face.append(
        f'<rect x="{left - 20:.1f}" y="{top:.1f}" width="{paths["shade_right"] - left + 20:.1f}" '
        f'height="{height:.1f}" fill="{scene["tower_shade"]}"/>'
    )
    face.append(f'<path d="{paths["cap"]}" fill="{scene["crown"]}"/>')
    face.append('</g>')

    parts = [f'<clipPath id="tower-shape"><path d="{body}"/></clipPath>']

    if scene['rim']:
        # Backlight: the face slides down inside the outline and uncovers a gold rim along the top.
        # The clip inside the shifted group follows the shift; the outer one keeps the outline.
        parts.append(f'<path d="{body}" fill="{scene["rim"]}"/>')
        parts.append('<g clip-path="url(#tower-shape)"><g transform="translate(0 16)">')
        parts.extend(face)
        parts.append('</g></g>')
    else:
        parts.extend(face)

    parts.append(
        f'<rect x="{plinth_x:.1f}" y="{plinth_y:.1f}" width="{plinth_width:.1f}" height="{plinth_height:.1f}" '
        f'rx="10" fill="{scene["plinth"]}"/>'
    )

    return '\n'.join(parts)


def tower_reflection(scene):
    """The tower mirrored in the calm water: squashed, fading out, broken by thin ripple gaps."""
    paths = tower_paths(scene)
    tower_width = TOWER_PHOTO_WIDTH * scene['tower_scale']
    plinth_x, plinth_y, plinth_width, plinth_height = paths['plinth']
    squash = 0.42
    ripples = []

    for index, y in enumerate(range(TOWER_BASE, TOWER_BASE + 300, 30)):
        ripples.append(
            f'<rect x="{paths["left"] - 80:.0f}" y="{y}" width="{tower_width + 160:.0f}" height="24" '
            f'fill="#fff" fill-opacity="{max(1 - index * 0.11, 0):.2f}"/>'
        )

    mirrored = f'translate(0 {TOWER_BASE}) scale(1 {-squash}) translate(0 {-TOWER_BASE})'

    return '\n'.join([
        f'<mask id="ripples" maskUnits="userSpaceOnUse">{"".join(ripples)}</mask>',
        f'<g mask="url(#ripples)" opacity="{scene["reflection_opacity"]}" fill="{scene["reflection"]}">',
        f'<g transform="{mirrored}">',
        f'<path d="{paths["body"]}"/>',
        f'<rect x="{plinth_x:.1f}" y="{plinth_y:.1f}" width="{plinth_width:.1f}" height="{plinth_height:.1f}"/>',
        '</g>',
        '</g>',
    ])


def glitter(scene, top, band, index):
    """Sun dashes on one band of water under the sun: short, scattered, fading towards the viewer."""
    x = scene['sun_x']
    # Fixed pseudo-random pattern (offset as a share of the spread, length, row) so renders stay identical.
    pattern = [(-0.18, 0.60, 0), (0.30, 0.30, 1), (-0.02, 0.85, 2)]
    spread = 160 + index * 70
    thickness = 9 + index * 2
    opacity = 0.8 - index * 0.13
    dashes = []

    for offset, length_share, row in pattern:
        y = top + 16 + row * (band / 3)
        length = spread * length_share
        start_x = x + offset * spread * 1.6 - length / 2
        dashes.append(
            f'<rect x="{start_x:.0f}" y="{y:.0f}" width="{length:.0f}" height="{thickness}" '
            f'rx="{thickness / 2}" fill="{scene["glitter"]}" fill-opacity="{opacity:.2f}"/>'
        )

    return '\n'.join(dashes)


def boat(scene):
    """The logo's boat (no tile), from the 120-unit logo grid, bottom of the hull at (x, y)."""
    scale = scene['boat_scale']
    x = scene['boat_x']
    y = scene['boat_y']
    transform = f'translate({x - 62.5 * scale:.1f} {y - 104 * scale:.1f}) scale({scale})'

    return (
        f'<g transform="{transform}" filter="url(#shadow-small)">'
        f'<rect x="60" y="34" width="5" height="60" rx="2.5" fill="{scene["mast"]}"/>'
        f'<path d="M38 44 L98 19 Q102 62 66 88 Q52 66 38 44 Z" fill="{scene["sail"]}"/>'
        f'<path d="M33 46 L101 17" fill="none" stroke="{scene["mast"]}" stroke-width="4" stroke-linecap="round"/>'
        f'<path d="M26 92 H98 Q94 104 82 104 H40 Q30 104 26 92 Z" fill="{scene["hull"]}"/>'
        f'</g>'
    )


def waves(scene):
    parts = []

    for index, (top, height, wavelength, phase) in enumerate(WAVES):
        amount = index / (len(WAVES) - 1)
        color = mix(scene['wave_far'], scene['sea_near'], amount)
        parts.append(f'<path d="{wave_path(top, height, wavelength, phase)}" fill="{color}" filter="url(#shadow)"/>')
        next_top = WAVES[index + 1][0] if index + 1 < len(WAVES) else HEIGHT
        parts.append(glitter(scene, top, (next_top - top) * 0.6, index + 1))

    return parts


def wallpaper(scene):
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {HEIGHT}" width="{WIDTH}" height="{HEIGHT}">',
        defs(scene),
        sky(scene),
        sun(scene),
        gulls(scene),
        # Calm water up to the first wave: sun glitter, the tower's reflection, the far boat.
        f'<rect y="{HORIZON}" width="{WIDTH}" height="{HEIGHT - HORIZON}" fill="{scene["sea_far"]}"/>',
        glitter(scene, HORIZON, 140, 0),
        tower_reflection(scene),
        boat(scene),
        f'<g filter="url(#shadow)">{tower(scene)}</g>',
        *waves(scene),
        '</svg>',
    ]

    return '\n'.join(parts) + '\n'


def main():
    out_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).parent
    out_dir.mkdir(parents=True, exist_ok=True)

    for scene in (DARK, DAWN):
        path = out_dir / f'scirocco-torre-pali-{scene["name"]}.svg'
        path.write_text(wallpaper(scene))
        print(path)


if __name__ == '__main__':
    main()
