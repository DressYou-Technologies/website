"""Writes jobs-v12.json (founder, 2026-12-22: "max quality, highest effort, and real pieces that exist"): the information
pages' looks again, at the model's best quality and three times the size, each made of products on sale.

A reference is a shop's own photo of the product alone: <garment id>-<the shop's number for that photo>, or -d for a detail
cut from it at full size. src/assets/manifest.json names every product and its page. A long side of about 1500 px is enough."""
import json
import pathlib

INTRO = ("A real photograph from the online lookbook of a premium contemporary fashion house. Shot in a daylight photo studio "
         "on a medium-format digital camera with a long lens from several metres away, tack sharp from the hair to the shoes.")
BUILD = "tall and slim, with long legs and a head about an eighth of the body's height"
SKIN = ("Bare, healthy skin with visible pores and small natural irregularities, individual hairs, clear eyes. No airbrushing "
        "and no plastic smoothness.")
SAME = ("Image 1 is the model, photographed a moment ago. It is the same person here: keep the face, hair, skin tone, body and "
        "proportions exactly. The products below replace the outfit and shoes of image 1 completely: none of those appears here.")
REAL = ("These are real products. Reproduce each one exactly as its product photos show it: the same colour, material and "
        "surface, pattern and its scale, collar, buttons, pockets, seams, stitching, length and cut. Close-ups show the "
        "surface of the same item, not another one. Take only the products from their photos. ")
LIGHT = ("One very large soft window-like source from the upper left with a gentle fill from the right, so the face, the folds "
         "and the fabrics have shape and depth. A soft natural shadow falls on the floor to the right of the shoes, darkest "
         "where the soles touch the ground.")
SET = ("A seamless light grey paper backdrop close to #f0f0ee, bright and even, without a visible horizon, texture or vignette. "
       "Full length, feet included, the model centred and filling about 88% of the height, with clear space above the hair and "
       "below the soles. Camera at hip height, straight on, natural proportions.")
END = ("Natural colour, fine tonal detail, no colour cast, no HDR look. No text, no watermark, no props, no added accessories.")
POSES = {
    "pocket": "Standing at ease as a professional model does between two frames: the weight on one leg, one hand resting in a "
              "trouser pocket, the other arm loose, shoulders relaxed, a calm and confident look into the camera.",
    "coat": "Standing at ease as a professional model does between two frames: the weight on one leg, one hand resting in a "
            "pocket of the {outer}, the other arm loose, shoulders relaxed, a calm and confident look into the camera.",
    "easy": "Standing at ease as a professional model does between two frames: the weight settled on one leg, both arms loose "
            "with a little air between them and the body, soft hands, shoulders relaxed, a calm and confident look into the "
            "camera.",
    "step": "At the end of a slow step towards the camera: one foot ahead of the other, both soles on the ground, arms loose, "
            "shoulders relaxed, a calm and confident look into the camera.",
    "turn": "The body turned slightly to one side and the face to the camera, the weight on the back leg, arms loose with soft "
            "hands, shoulders relaxed, the start of a natural smile.",
    "even": "Standing straight and relaxed, front-on, the weight even on both feet, arms loose at the sides, a calm look into "
            "the camera.",
}
# id: (person, or the id of the picture that already shows them; what each image is; how it is worn and falls; pose)
SKIRT = ("the long skirt", ["g-navy-skirt-2", "g-navy-skirt-3"])
SILK = "the bias-cut silk satin falls long and close to the ankle with a soft sheen and a slight swing at the hem"
LOOKS = {
    # The try-on page shows its twin too, in plain basics.
    "twin-w-basics": ("a woman in her mid-twenties, Black with warm brown skin, very short natural hair, small plain gold hoops",
                      [("the T-shirt", ["g-soft-tee-6"]), ("the trousers", ["g-slim-trousers-0"]), ("the shoes", ["g-patent-loafers-2", "g-patent-loafers-0"])],
                      "The T-shirt is tucked in and the trousers sit at the waist: the cotton jersey is matt and soft, the wool "
                      "has a clean pressed line and breaks once on the shoe", "even"),
    "look-w-suede": ("twin-w-basics",
                     [("the jacket, worn open", ["g-suede-jacket-5"]), ("the striped top", ["g-striped-top-2", "g-striped-top-3"]), ("the jeans", ["g-blue-jeans-0"]), ("the shoes", ["g-patent-loafers-2", "g-patent-loafers-0"])],
                     "The striped top is tucked into the jeans, which sit at the waist: the suede has nap and depth, the cotton "
                     "has weight, the denim breaks softly on the shoe", "coat", "jacket"),
    "look-m-plaid": ("a man in his mid-twenties, Korean, black hair parted in the middle and falling to his ears",
                     [("the checked overshirt, worn open", ["g-plaid-overshirt-0", "g-plaid-overshirt-d"]), ("the T-shirt", ["g-grey-tee-0"]), ("the corduroy trousers", ["g-cream-cords-0", "g-cream-cords-1"]), ("the boots", ["g-suede-boots-0", "g-suede-boots-1"])],
                     "The hem of the T-shirt hangs over the waistband: the tweed is dry and slightly hairy, the corduroy shows "
                     "its fine ribs and stacks a little on the boots", "easy"),
    "look-w-cardigan": ("a woman in her late twenties, Colombian, long dark wavy hair",
                        [("the cardigan, buttoned up and worn as a top", ["g-burgundy-cardigan-1"]), ("the pleated skirt", ["g-floral-skirt-0", "g-floral-skirt-d"]), ("the boots", ["g-tall-boots-2", "g-tall-boots-0"]), ("the bag, carried on one shoulder", ["g-brown-bag-0", "g-brown-bag-1"])],
                        "The skirt covers the knee and its hem ends over the shaft of the boots: the knit is thick and matt, the "
                        "fine pleats open a little with the pose, the suede is soft and dark", "step"),
    # What to wear by temperature, from warm to cold.
    "look-m-indigo": ("a man in his mid-twenties, Hawaiian, dark curly hair",
                      [("the shirt, worn loose and buttoned", ["g-indigo-shirt-0", "g-indigo-shirt-d"]), ("the shorts", ["g-cream-shorts-6"]), ("the sandals, worn with bare feet", ["g-suede-sandals-1", "g-suede-sandals-0"])],
                      "The shorts end just above the knee: the woven jacquard is light and a little textured, the cotton of the "
                      "shorts holds its pleat", "pocket"),
    "look-w-yellow": ("a woman in her mid-twenties, Indian, long straight black hair",
                      [("the shirt", ["g-yellow-shirt-1"]), ("the skirt", ["g-blue-skirt-2", "g-blue-skirt-3"]), ("the loafers", ["g-ebano-loafers-1", "g-ebano-loafers-2"])],
                      "The front of the shirt is tucked in, its sleeves are rolled once and its top two buttons are open: the "
                      "poplin is crisp, the silk satin of the skirt falls to the middle of the calf with a soft sheen", "turn"),
    "look-m-rugby": ("a man in his early twenties, Irish, short copper-red hair and freckles",
                     [("the rugby shirt, worn loose", ["g-beige-rugby-2", "g-beige-rugby-4"]), ("the corduroy trousers", ["g-dark-cords-0", "g-dark-cords-4"]), ("the trainers", ["g-suede-trainers-0", "g-suede-trainers-4"])],
                     "The jersey is heavy, the wide corduroy is soft and rests on the trainers", "pocket"),
    "look-w-trench": ("a woman in her late twenties, Japanese, a black chin-length bob with a fringe",
                      [("the coat, worn open", ["g-collar-trench-5", "g-collar-trench-6"]), ("the turtleneck", ["g-camel-knit-5"]), ("the jeans", ["g-dark-jeans-0"]), ("the ankle boots", ["g-ankle-boots-1", "g-ankle-boots-2"])],
                      "The coat reaches below the knee and keeps its black leather collar: the cotton is dry and creased, the "
                      "knit is thick, the raw denim is straight and dark, its hem on the boots", "coat", "coat"),
    "look-m-overcoat": ("a man in his late twenties, Nigerian with deep dark skin, short twists",
                        [("the overcoat, worn open", ["g-overcoat-0", "g-overcoat-4"]), ("the jumper", ["g-ecru-knit-1", "g-ecru-knit-3"]), ("the striped scarf, loose around the neck with both ends hanging in front", ["g-scarf-4", "g-scarf-1"]), ("the trousers", ["g-wool-trousers-0"]), ("the boots", ["g-hiking-boots-1", "g-hiking-boots-4"])],
                        "The coat reaches below the knee: the herringbone wool is heavy, the knit is thick, the trousers keep "
                        "their crease and break on the boots", "easy"),
    # What to wear to a wedding.
    "look-w-cornflower": ("a woman in her late twenties, Ghanaian with deep dark skin, her hair in a sleek high bun, small gold earrings",
                          [("the dress", ["g-blue-dress-0"]), ("the sandals", ["g-silver-sandals-2", "g-silver-sandals-0"])],
                          "An elegant wedding guest: the dress has a high halter collar with one narrow opening below it, no "
                          "sleeves, and a pleated hem that falls in points around the calves. The crêpe is matt and fluid and "
                          "skims the body without clinging", "turn"),
    "look-m-greysuit": ("a man in his early thirties, Lebanese, dark wavy hair and a short neat beard",
                        [("the double-breasted jacket, buttoned", ["g-suit-jacket-0", "g-suit-jacket-5"]), ("the suit's trousers", ["g-suit-trousers-0", "g-suit-trousers-4"]), ("the shirt, open at the collar, with no tie", ["g-white-shirt-0", "g-white-shirt-3"]), ("the loafers", ["g-penny-loafers-0", "g-penny-loafers-1"])],
                        "Jacket and trousers are one suit of the same grey wool, whose small woven check shows up close: the "
                        "shoulders fit, the sleeves show a little cuff, the trousers break once on the loafers", "pocket"),
    "look-w-fig": ("a woman in her mid-twenties, Danish, platinum blonde hair in a low bun",
                   [("the long dress", ["g-fig-dress-2", "g-fig-dress-3"]), ("the sandals", ["g-fig-sandals-2", "g-fig-sandals-0"])],
                   "An elegant wedding guest: the dress falls straight from thin straps to a gathered skirt whose hem is at the "
                   "ankle, so the sandals show. The crêpe is matt, opaque and fluid", "even"),
    "look-w-floral": ("a woman in her early thirties, Greek, long dark brown hair",
                      [("the long-sleeved dress", ["g-print-dress-0", "g-print-dress-d"]), ("the boots", ["g-bordeaux-boots-1", "g-bordeaux-boots-2"])],
                      "An elegant wedding guest: the dress is long and full, gathered at the high neck, its ruffled cuffs at the "
                      "wrists and its hem at the ankle, so the pointed toes and heels of the boots show. The silk is light, "
                      "lined and opaque, its small flowers sharp all over", "step"),
    # What to wear to an interview.
    "look-w-blazer": ("a woman in her late twenties, Ethiopian, long thin braids tied back",
                      [("the blazer, worn open", ["g-brown-blazer-2", "g-brown-blazer-3"]), ("the striped shirt, tucked in", ["g-striped-shirt-0", "g-striped-shirt-3"]), ("the trousers", ["g-brown-trousers-2", "g-brown-trousers-3"]), ("the loafers", ["g-fig-loafers-4", "g-fig-loafers-2"])],
                      "Blazer and trousers are one suit of the same dark chocolate wool: the shoulders fit, the shirt is crisp "
                      "with its top button open, the trousers fall straight and break on the loafers", "easy"),
    "look-m-navysuit": ("a man in his late twenties, Indian, short black hair, clean-shaven",
                        [("the jacket, worn open", ["g-navy-jacket-0", "g-navy-jacket-3"]), ("the trousers", ["g-navy-trousers-0", "g-navy-trousers-3"]), ("the shirt, tucked in, its top button open, with no tie", ["g-white-shirt-0", "g-white-shirt-3"]), ("the shoes", ["g-suede-derbies-0", "g-suede-derbies-1"])],
                        "Jacket and trousers are one suit of the same navy wool: the soft shoulders fit, the sleeves show a "
                        "little cuff, the pleated trousers break once on the shoes", "easy"),
    "look-w-camelblazer": ("a woman in her mid-twenties, Turkish, wearing a plain cream hijab, neatly draped",
                           [("the jacket, worn open", ["g-camel-blazer-0", "g-camel-blazer-1"]), ("the knitted polo", ["g-navy-polo-jumper-2", "g-navy-polo-jumper-3"]), ("the jeans", ["g-dark-jeans-0"]), ("the loafers", ["g-saddle-loafers-1", "g-saddle-loafers-2"])],
                           "The jacket is a little oversized and covers the hips: the wool twill is thick and soft, the knit is "
                           "fine, the raw denim is straight and dark, its hem just above the loafers", "pocket"),
    "look-m-embroidered": ("a man in his mid-twenties, Brazilian with brown skin, a short afro",
                           [("the embroidered shirt, worn loose, its top button open", ["g-embroidered-shirt-0", "g-embroidered-shirt-3"]), ("the trousers", ["g-black-trousers-8"]), ("the shoes", ["g-lace-derbies-0", "g-lace-derbies-3"])],
                           "The hand embroidery stands out in thread along the lower half of the shirt and its cuffs: the wool "
                           "trousers are full at the hip, pleated, and break on the shoes", "pocket"),
    # What to wear with olive green trousers.
    "look-w-olivenavy": ("a woman in her mid-twenties, Scottish, long wavy auburn hair",
                         [("the jumper", ["g-navy-jumper-0"]), ("the wide trousers", ["g-olive-wide-0", "g-olive-wide-5"]), ("the loafers", ["g-tassel-loafers-5", "g-tassel-loafers-3"])],
                         "The front of the jumper is tucked in: the knit is fine and even, the cotton twill is sturdy, wide and "
                         "just clears the loafers", "pocket"),
    "look-m-olivedenim": ("a man in his mid-twenties, Jamaican, long locs tied back",
                          [("the denim jacket, worn open", ["g-denim-coat-0", "g-denim-coat-4"]), ("the T-shirt", ["g-white-tee-4"]), ("the cargo trousers", ["g-olive-cargo-0", "g-olive-cargo-4"]), ("the shoes", ["g-brown-derbies-0", "g-brown-derbies-3"])],
                          "The jacket keeps its brown corduroy collar: the denim is rigid with worn seams, the jersey is thick, "
                          "the ripstop trousers are loose and rest on the shoes", "easy"),
    "look-w-oliveblack": ("a woman in her early twenties, Vietnamese, long straight black hair",
                          [("the short leather jacket, worn open", ["g-leather-jacket-0"]), ("the T-shirt, tucked in", ["g-soft-tee-6"]), ("the belted trousers, with a strap around each ankle", ["g-olive-belted-10"]), ("the ankle boots", ["g-ankle-boots-1", "g-ankle-boots-2"])],
                          "The jacket ends at the waist: the leather is supple with real grain and soft highlights, the trousers "
                          "are high-waisted and gathered at the ankle by their straps, over the boots", "easy"),
    "look-m-olivegrey": ("a man in his late twenties, Dutch, tousled dark blond hair",
                         [("the jumper", ["g-grey-jumper-0", "g-grey-jumper-2"]), ("the fatigue trousers", ["g-olive-fatigue-0", "g-olive-fatigue-5"]), ("the white canvas trainers", ["g-canvas-trainers-4", "g-canvas-trainers-5"])],
                         "The cashmere is soft with a light halo of fibres, the cotton trousers are straight with patch pockets "
                         "and rest on the trainers", "pocket"),
    # One long skirt, five outfits, one person.
    "look-w-skirtwork": ("a woman in her late twenties, Portuguese, dark brown hair in a low bun",
                         [("the striped shirt, tucked in, its top button open", ["g-striped-shirt-0", "g-striped-shirt-3"]), SKIRT, ("the shoes", ["g-patent-loafers-2", "g-patent-loafers-0"])],
                         f"The poplin is crisp, {SILK}, and the loafers show below it", "easy"),
    "look-w-skirtweekend": ("look-w-skirtwork",
                            [("the rugby shirt, its front tucked in", ["g-red-rugby-2", "g-red-rugby-4"]), SKIRT, ("the canvas trainers", ["g-canvas-trainers-0", "g-canvas-trainers-1"])],
                            f"The jersey is heavy, {SILK}, and the trainers show below it", "step"),
    "look-w-skirtcold": ("look-w-skirtwork",
                         [("the jumper, worn over the skirt's waist", ["g-green-jumper-0"]), SKIRT, ("the riding boots, their feet showing under the hem", ["g-riding-boots-2", "g-riding-boots-0"])],
                         f"The knit is thick and speckled, {SILK}", "easy"),
    "look-w-skirtevening": ("look-w-skirtwork",
                            [("the short leather jacket, worn open", ["g-leather-jacket-0"]), ("the T-shirt, tucked in", ["g-white-pocket-tee-0"]), SKIRT, ("the sandals", ["g-black-sandals-1", "g-black-sandals-0"])],
                            f"The leather is supple with soft highlights, {SILK}, and the sandals show below it", "turn"),
    "look-w-skirtcool": ("look-w-skirtwork",
                         [("the long trench coat, worn open, its belt hanging loose at the sides", ["g-belted-trench-9"]), ("the striped top, tucked in", ["g-striped-top-2", "g-striped-top-3"]), SKIRT, ("the white canvas trainers", ["g-canvas-trainers-4", "g-canvas-trainers-5"])],
                         f"The coat reaches the middle of the calf and its cloth has weight, {SILK}, and the trainers show below "
                         "it", "step"),
}


def job(name, person, products, falls, pose, outer=""):
    refs, lines = ([person] if person in LOOKS else []), []
    for what, photos in products:
        n = len(refs) + 1
        more = {1: "", 2: f" Image {n + 1} shows the same item again, closer or from another side."}[len(photos)]
        lines.append(f"Image {n} is {what}.{more}")
        refs += photos
    who = SAME if person in LOOKS else f"An original, fictional adult model who resembles no real person: {person}, {BUILD}."
    parts = {"SUBJECT": f"{who} {SKIN}", "OUTFIT": "\n".join(lines) + f"\n{REAL}{falls}, with natural creases at the elbows, hips and knees.",
             "POSE": POSES[pose].format(outer=outer), "LIGHT": LIGHT, "SET AND FRAMING": SET}
    return {"id": name, "prompt": "\n\n".join([INTRO, *(f"{k}\n{v}" for k, v in parts.items()), END]), "refs": refs,
            "size": "1536x3072", "quality": "max", "format": "png", "model": "gpt-image-2.6-sunburst"}


jobs = [job(name, *look) for name, look in LOOKS.items()]
pathlib.Path(__file__).with_name("jobs-v12.json").write_text(json.dumps(jobs, indent=1, ensure_ascii=False))
print(len(jobs), "jobs")
