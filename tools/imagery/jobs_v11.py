"""Writes jobs-v11.json (founder, 2026-12-22): the information pages' looks, each in a clearly different style and made
of real shops' garments (src/assets/manifest.json names each one's source). Every person stands on the same flat ground
with the same room around them, which frame.py then measures. The garment refs are the shops' photos, cut out."""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))  # -I drops the script's own folder
from jobs_v2 import CATALOGUE, CLEAN, LOOK, ORIGINAL, POSES  # noqa: E402
from jobs_v3 import MODEL_BUILD  # noqa: E402

FRAME = ("Full-length studio fashion photo. A seamless, evenly lit, very light warm grey backdrop (#f0efed), one flat tone "
         "from edge to edge: no gradient, no vignette, no horizon line and no visible corner between wall and floor, only a "
         "small soft shadow right under the shoes. Soft diffused light. Taken from several metres away with a long lens at hip "
         "height, so the proportions are a fashion model's: long legs, and a head about an eighth of the body's height. "
         + LOOK + " The whole person is in the frame, centred, "
         "from the top of the hair to the soles of the shoes, and takes about three quarters of the frame's height, with the "
         "same generous empty space above the head as below the feet. " + CLEAN)
SAME = "Keep the person from the first image exactly: same face, hair, skin tone, body and proportions. "

# The try-on page shows its twin too, in plain basics, and the skirt guide dresses one person five times.
TWINS = {
    "twin-w-basics": ("a woman in her mid-twenties, Black with warm brown skin, very short natural hair, small plain gold hoops",
                      "She wears plain fitted basics: a black short-sleeved T-shirt, slim black trousers and flat black shoes."),
}
# id: (person, or the id of the image that already shows them; garments; how they are worn; pose)
LOOKS = {
    "look-w-suede": ("twin-w-basics", ["g-suede-jacket", "g-mariner-top", "g-washed-jeans", "g-penny-loafers"],
                     "the rust suede jacket worn open over the navy and white striped top, the washed blue jeans and the black penny loafers", "pocket"),
    "look-m-plaid": ("a man in his mid-twenties, Korean, black hair parted in the middle and falling to his ears", ["g-plaid-overshirt", "g-pocket-tee", "g-double-knee", "g-suede-boots"],
                     "the plaid wool overshirt worn open over the light blue T-shirt, the tan double-knee work trousers and the brown suede lace-up boots", "neutral"),
    "look-w-cable": ("a woman in her late twenties, Colombian, long dark wavy hair", ["g-cable-cardigan", "g-floral-skirt", "g-knee-boots", "g-black-bag"],
                     "the green cable cardigan buttoned up as a top, the floral skirt, the black knee-high boots and the small black bag on one shoulder", "contrapposto"),
    # What to wear by temperature, from warm to cold.
    "look-m-palm": ("a man in his mid-twenties, Hawaiian, dark curly hair", ["g-palm-shirt", "g-denim-shorts", "g-brown-sandals"],
                    "the short-sleeved palm-print shirt worn loose, the blue denim shorts and the brown leather sandals", "neutral"),
    "look-w-yellow": ("a woman in her mid-twenties, Indian, long straight black hair", ["g-yellow-shirt", "g-blue-wide", "g-two-tone-loafers"],
                      "the pale yellow shirt with its front tucked in, the light blue wide trousers and the black and cream loafers", "pocket"),
    "look-m-rugby": ("a man in his early twenties, Irish, short copper-red hair and freckles", ["g-rugby", "g-brown-cords", "g-canvas-trainers"],
                     "the green and blue striped long-sleeved rugby shirt worn loose, the dark brown corduroy trousers and the navy canvas trainers", "pocket"),
    "look-w-cordtrench": ("a woman in her late twenties, Japanese, a black chin-length bob with a fringe", ["g-cord-trench", "g-breton", "g-dark-straight-jeans", "g-chelsea-blundstone"],
                          "the ochre corduroy trench coat worn open over the striped long-sleeved top, the dark jeans and the black ankle boots", "neutral"),
    "look-m-camel": ("a man in his late twenties, Nigerian with deep dark skin, short twists", ["g-camel-overcoat", "g-green-jumper", "g-plaid-scarf", "g-navy-pleated", "g-tan-boots"],
                     "the long camel overcoat worn open over the green wool jumper, the navy and green plaid scarf hanging loose around the neck, the navy pleated trousers and the tan leather lace-up boots", "neutral"),
    # What to wear to a wedding.
    "look-w-magenta": ("a woman in her late twenties, Ghanaian with deep dark skin, her hair in a sleek high bun, small gold earrings", ["g-magenta-dress", "g-pink-heels"],
                       "the magenta satin midi dress and the pale pink slingback heels", "contrapposto"),
    "look-m-pinstripe": ("a man in his early thirties, Lebanese, dark wavy hair and a short neat beard", ["g-pinstripe-jacket", "g-pinstripe-trousers", "g-white-poplin", "g-penny-loafers"],
                         "the dark brown pinstripe double-breasted suit, jacket buttoned, over the white shirt open at the collar with no tie, and the black penny loafers", "pocket"),
    "look-w-navyslip": ("a woman in her mid-twenties, Danish, platinum blonde hair in a low bun", ["g-navy-slip", "g-cream-heels"],
                        "the long navy slip dress with thin beaded straps and the cream heeled sandals", "neutral"),
    "look-w-crochet": ("a woman in her early thirties, Greek, long dark brown hair", ["g-crochet-dress", "g-knee-boots"],
                       "the long burgundy crochet-knit dress with long sleeves and the black knee-high boots, whose feet show under the hem", "contrapposto"),
    # What to wear to an interview.
    "look-w-blazer": ("a woman in her late twenties, Ethiopian, long thin braids tied back", ["g-wool-blazer", "g-tuxedo-stripe", "g-black-pleated", "g-penny-loafers"],
                      "the dark brown wool blazer worn open over the blue striped shirt, tucked into the black pleated trousers, and the black penny loafers", "neutral"),
    "look-m-herringbone": ("a man in his late twenties, Indian, short black hair, clean-shaven", ["g-herringbone-jacket", "g-navy-pleated", "g-white-poplin", "g-lug-shoes"],
                           "the navy suit, jacket open, over the white shirt buttoned to one below the collar with no tie, tucked in, and the dark brown suede lace-up shoes", "neutral"),
    "look-w-cordblazer": ("a woman in her mid-twenties, Turkish, wearing a plain sand-coloured hijab", ["g-cord-blazer", "g-navy-polo", "g-dark-straight-jeans", "g-two-tone-loafers"],
                          "the brown corduroy blazer worn open over the navy knit polo, the dark jeans and the black and cream loafers", "contrapposto"),
    "look-m-lime": ("a man in his mid-twenties, Brazilian with brown skin, a short afro", ["g-lime-blazer", "g-black-tee", "g-black-pleated", "g-black-shoes"],
                    "the green and yellow plaid blazer worn open over the black T-shirt, tucked into the black pleated trousers, and the black leather lace-up shoes", "pocket"),
    # What to wear with olive green trousers.
    "look-w-olivenavy": ("a woman in her mid-twenties, Scottish, long wavy auburn hair", ["g-navy-sweater", "g-olive-wide", "g-boat-shoes"],
                         "the faded navy jumper with its front tucked in, the dark olive wide trousers and the brown leather boat shoes", "pocket"),
    "look-m-olivedenim": ("a man in his mid-twenties, Jamaican, long locs tied back", ["g-denim-trucker", "g-white-tee", "g-olive-cargo", "g-camp-mocs"],
                          "the washed denim jacket worn open over the white T-shirt, the olive cargo trousers and the tan suede moccasins", "neutral"),
    "look-w-oliveblack": ("a woman in her early twenties, Vietnamese, long straight black hair", ["g-black-jacket", "g-black-tee", "g-olive-swell", "g-black-shoes"],
                          "the short black nylon jacket worn half open over the black T-shirt, the light olive loose trousers and the black leather lace-up shoes", "neutral"),
    "look-m-olivegrey": ("a man in his late twenties, Dutch, tousled dark blond hair", ["g-grey-crewneck", "g-olive-fatigue", "g-white-sneakers"],
                         "the grey crewneck jumper, the olive fatigue trousers and the white leather trainers", "pocket"),
    # One long skirt, five outfits, one person.
    "look-w-skirtwork": ("a woman in her late twenties, Portuguese, dark brown hair in a low bun", ["g-tuxedo-stripe", "g-satin-skirt", "g-penny-loafers"],
                         "the blue striped shirt tucked into the long black satin skirt, and the black penny loafers", "neutral"),
    "look-w-skirtweekend": ("look-w-skirtwork", ["g-blue-rugby", "g-satin-skirt", "g-canvas-trainers"],
                            "the striped rugby shirt with its front tucked into the long black satin skirt, and the navy canvas trainers", "contrapposto"),
    "look-w-skirtcold": ("look-w-skirtwork", ["g-green-jumper", "g-satin-skirt", "g-knee-boots"],
                         "the green wool jumper worn over the long black satin skirt, and the black knee-high boots, whose feet show under the hem", "neutral"),
    "look-w-skirtevening": ("look-w-skirtwork", ["g-leather-bomber", "g-white-tee", "g-satin-skirt", "g-cream-heels"],
                            "the short black leather jacket worn open over the white T-shirt, tucked into the long black satin skirt, and the cream heeled sandals", "contrapposto"),
    "look-w-skirtcool": ("look-w-skirtwork", ["g-cord-trench", "g-breton", "g-satin-skirt", "g-white-sneakers"],
                         "the long ochre corduroy trench coat worn open over the striped top, tucked into the long black satin skirt, and the white leather trainers", "neutral"),
}


def wear(person, garments, how, pose):
    known = person in TWINS or person in LOOKS
    who = SAME + "Dress them in " if known else f"Photo of {ORIGINAL}: {person}, {MODEL_BUILD}. They wear "
    rest = " Remove the clothes they wear in the first image completely." if known else ""
    return {"refs": [person, *garments] if known else garments,
            "prompt": f"{who}{how}. Each garment is exactly the one in the images: its colour, fabric, pattern, cut, length and "
                      f"details.{rest} Take nothing else from the images. {CATALOGUE}{POSES[pose]} {FRAME}"}


jobs = [{"id": i, "prompt": f"Photo of {ORIGINAL}: {who}, {MODEL_BUILD}. {basics} {CATALOGUE}{POSES['neutral']} {FRAME}"} for i, (who, basics) in TWINS.items()]
jobs += [{"id": i, **wear(*look)} for i, look in LOOKS.items()]
for job in jobs:
    job.update(size="1024x1536", quality="high", model="gpt-image-2.6-sunburst")
pathlib.Path(__file__).with_name("jobs-v11.json").write_text(json.dumps(jobs, indent=1))
print(len(jobs), "jobs")
