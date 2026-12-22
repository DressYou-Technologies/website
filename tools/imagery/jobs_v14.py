"""Writes jobs-v14.json (founder, 2026-12-22): the hero wall's 27 people made again in DressYou's own colours.

"The hero is too colorful": every product is itself black, grey, white or cream, the papers are neutral greys, and only
skin and hair (and two pairs of jeans) bring colour. Same model, light, scale and recipe as v13.

A reference is a shop's own photo of the product alone: <garment id>-<the shop's number for that photo>, or for the site's
own items -m, the cutout laid on grey, and -d, a detail cut from the shop's photo at full size.
src/assets/manifest.json names every product and its page."""
import json
import pathlib

INTRO = ("A real photograph from the online lookbook of a premium contemporary fashion house. Shot in a daylight photo studio "
         "on a medium-format digital camera with a long lens from several metres away, tack sharp from the hair to the shoes.")
BUILD = "tall and slim, with long legs and a head about an eighth of the body's height"
SKIN = ("Bare, healthy skin with visible pores and small natural irregularities, individual hairs, clear eyes. No airbrushing "
        "and no plastic smoothness.")
REAL = ("These are real products. Reproduce each one exactly as its product photos show it: the same colour, material and "
        "surface, pattern and its scale, collar, buttons, pockets, seams, stitching, length and cut. Close-ups show the "
        "surface of the same item, not another one. Take only the products from their photos. ")
LIGHT = ("One very large soft window-like source from the upper left with a gentle fill from the right, so the face, the folds "
         "and the fabrics have shape and depth. Black clothes keep their detail: every seam, fold and edge can be read. White "
         "clothes are clean and bright, with soft neutral shading. A soft natural shadow falls on the floor to the right of the "
         "shoes, darkest where the soles touch the ground.")
WALL_SET = ("A seamless paper backdrop in {paper}, without any tint, lit with a soft, gradual falloff towards the edges. The "
            "floor is the same paper and runs into the wall without a visible horizon, texture or prop. Full length, feet "
            "included, the model centred and filling about 76% of the height, with the same clear space above the hair as below "
            "the soles, about an eighth of the picture each. Camera at hip height, straight on, natural proportions.")
END = ("Natural colour in the skin, the eyes and the hair, fine tonal detail, no colour cast, no HDR look. No text, no watermark, "
       "no props, no added accessories.")
PAPER = {"pale": "a very light neutral grey close to #e6e6e6", "light": "a light neutral grey close to #d9d9d9",
         "mid": "a neutral grey close to #cbcbcb", "deep": "a medium neutral grey close to #bdbdbd"}
EASE = "Standing at ease as a professional model does between two frames: "
POSES = {
    "pocket": EASE + "the weight on one leg, one hand resting in a trouser pocket, the other arm loose, shoulders relaxed, a calm "
              "and confident look into the camera.",
    "coat": EASE + "the weight on one leg, one hand resting in a pocket of the {outer}, the other arm loose, shoulders relaxed, a "
            "calm and confident look into the camera.",
    "both": EASE + "the weight on one leg, both hands resting in the pockets of the {outer}, elbows relaxed, shoulders down, a "
            "calm and confident look into the camera.",
    "easy": EASE + "the weight settled on one leg, both arms loose with a little air between them and the body, soft hands, "
            "shoulders relaxed, a calm and confident look into the camera.",
    "smile": EASE + "the weight settled on one leg, both arms loose with a little air between them and the body, soft hands, "
             "shoulders relaxed, a natural, warm smile into the camera.",
    "step": "At the end of a slow step towards the camera: one foot ahead of the other, both soles on the ground, arms loose, "
            "shoulders relaxed, a calm and confident look into the camera.",
    "turn": "The body turned slightly to one side and the face to the camera, the weight on the back leg, arms loose with soft "
            "hands, shoulders relaxed, the start of a natural smile.",
}
WHITE_TEE = ("the T-shirt", ["g-white-tee-4"])
# id: (person; what each image is; how it is worn and falls; pose; its pocketed layer; paper)
WALL = {
    "wall-w-blackblazer": ("a woman in her late twenties, Ugandan with deep dark skin, very short natural hair",
                           [("the blazer, worn open", ["g-quinn-blazer-2", "g-quinn-blazer-3"]), ("the T-shirt, tucked in", ["g-white-pocket-tee-0"]), ("the trousers", ["g-lou-trousers-2", "g-lou-trousers-3"]), ("the flat shoes", ["g-patent-flats-2", "g-patent-flats-0"])],
                           "Blazer and trousers make one black suit: the blazer is oversized and covers the hips, its wool is dry and matt, "
                           "the trousers are very wide, pleated and long, so that only the toes of the shoes show", "pocket", "", "pale"),
    "wall-w-greycoat": ("a woman in her late twenties, Egyptian, wearing a plain light grey hijab, neatly draped over the neck",
                        [("the long double-breasted coat, worn open with its belt hanging loose", ["g-clea-coat-2", "g-clea-coat-3"]), ("the jumper, whose neckline is under the hijab", ["g-ivory-knit-4"]), ("the trousers", ["g-eva-trousers-4"]), ("the flat shoes", ["g-grey-flats-1", "g-grey-flats-2"])],
                        "The coat reaches the lower calf: its grey wool is dense, brushed and a little hairy, the knit is thick and soft, the "
                        "pleated white cotton trousers have turned-up hems and end just above the shoes", "coat", "coat", "mid"),
    "wall-w-velvetdress": ("a woman in her early thirties, Finnish, a blunt platinum blonde bob",
                           [("the long dress", ["g-velvet-dress-4"]), ("the sandals", ["g-patent-sandals-2", "g-patent-sandals-0"])],
                           "An elegant evening guest: the dress has wide straps and a scoop neckline and falls to the ankle without clinging, "
                           "so the sandals show: the velvet is deep, soft and opaque and catches the light along its folds", "turn", "", "pale"),
    "wall-w-ivorysuit": ("a woman in her mid-twenties, Black with deep brown skin, very long thin box braids",
                         [("the blazer, worn open", ["g-ivory-blazer-0"]), ("the turtleneck, tucked in", ["g-black-turtleneck-4"]), ("the trousers", ["g-ivory-trousers-0"]), ("the slingback shoes", ["g-patent-slingbacks-2", "g-patent-slingbacks-0"])],
                         "Blazer and trousers are one suit of the same ivory wool: the blazer is slim, with clean shoulders, and ends at the "
                         "hips, the high-waisted trousers have two patch pockets at the front, are long and flare a little over the shoes",
                         "easy", "", "deep"),
    "wall-w-leatherskirt": ("a woman in her late twenties, Irish, long wavy copper hair and freckles",
                            [("the turtleneck jumper, its front tucked in", ["g-cable-turtleneck-0"]), ("the long leather skirt", ["g-leather-skirt-4"]), ("the knee-high boots", ["g-knee-boots-1", "g-knee-boots-0"])],
                            "The jumper is short, its cream wool thick, with raised cables and a folded collar; the skirt is straight and "
                            "falls to the lower calf, over the shaft of the boots: its leather is supple, with soft highlights and one seam "
                            "across at the knee", "turn", "", "deep"),
    "wall-w-leatherjacket": ("a woman in her late twenties, Venezuelan, long dark curly hair",
                       [("the leather jacket, worn open", ["g-snap-leather-4", "g-snap-leather-5"]), ("the T-shirt, tucked in", ["g-white-tee-4"]), ("the jeans", ["g-black-jeans-0"]), ("the ankle boots", ["g-harness-boots-4", "g-harness-boots-0"])],
                       "The jacket ends at the hips: its black leather is grained and supple, with a high collar and small silver snaps, the "
                       "washed black denim is straight and flares a little over the boots", "pocket", "", "pale"),
    "wall-w-checkcoat": ("a woman in her late twenties, Swedish, blonde hair loosely pinned up",
                         [("the long checked coat, worn open", ["g-check-coat-0"]), ("the turtleneck jumper, its front tucked in", ["g-wool-turtleneck-0", "g-wool-turtleneck-4"]), ("the trousers", ["g-pleated-trousers-0"]), ("the ankle boots", ["g-square-boots-0", "g-square-boots-2"])],
                         "The coat reaches the lower calf, with full raglan sleeves: its wool is dry and thick and its fine grey check lines "
                         "up across the front, the wide black trousers are cropped and end just over the boots", "coat", "coat", "light"),
    "wall-w-breton": ("a woman in her mid-twenties, Chinese, a sleek black chin-length bob",
                      [("the striped jumper, its front tucked in", ["g-breton-jumper-0"]), ("the jeans", ["g-washed-jeans-0", "g-washed-jeans-3"]), ("the ballet flats", ["g-bow-ballerinas-2", "g-bow-ballerinas-5"])],
                      "The jumper is fine and close to the body, with four buttons along one shoulder: its ivory wool has narrow, even, "
                      "near-black stripes, the washed denim is pale and straight and ends just above the flats", "smile", "", "deep"),
    "wall-w-greysweats": ("a woman in her mid-twenties, Brazilian with light brown skin, one long braided ponytail over a shoulder",
                          [("the sweatshirt", ["g-grey-sweatshirt-0"]), ("the sweatpants", ["g-grey-sweatpants-0"]), ("the white canvas sneakers", ["g-canvas-sneakers-2", "g-canvas-sneakers-3"])],
                          "A matching set of the same grey marl fleece: the sweatshirt is short and ends at the waist, the trousers are wide and "
                          "straight and rest on the sneakers", "step", "", "light"),
    "wall-w-cricketvest": ("a woman in her early thirties, Filipina, shoulder-length black hair",
                           [("the knitted vest", ["g-cricket-vest-0"]), ("the shirt, worn under the vest", ["g-white-shirt-0", "g-white-shirt-3"]), ("the trousers", ["g-flannel-trousers-1"]), ("the loafers", ["g-weejuns-2", "g-weejuns-6"])],
                           "The vest ends at the hips: its white cotton is thick and cabled, with dark lines at the neck, the armholes and the "
                           "hem, the collar and the sleeves of the crisp white shirt show, the grey flannel trousers are soft and straight and "
                           "break on the loafers", "pocket", "", "deep"),
    "wall-w-knitdress": ("a woman in her mid-twenties, Sri Lankan, dark hair in a low bun",
                         [("the knitted dress", ["g-grey-knit-dress-0", "g-grey-knit-dress-5"]), ("the cardigan, worn open over the dress", ["g-grey-cardigan-0"]), ("the Mary Jane shoes", ["g-mary-janes-1", "g-mary-janes-0"])],
                         "Dress and cardigan are of the same fine grey merino: the dress has a square neckline and a skirt that flares to an "
                         "uneven hem at the lower calf, the cardigan is soft and ends at the hips", "turn", "", "mid"),
    "wall-w-fauxfur": ("a woman in her late twenties, Ethiopian, a full round afro",
                       [("the faux fur jacket, worn open", ["g-faux-fur-1"]), ("the turtleneck, tucked in", ["g-grey-turtleneck-0"]), ("the jeans", ["g-offwhite-jeans-0", "g-offwhite-jeans-4"]), ("the ankle boots", ["g-pointed-boots-2", "g-pointed-boots-0"])],
                       "The jacket ends at the hips: its black pile is short, dense and soft, with a small collar, the grey merino is fine, the "
                       "off-white denim is sturdy, straight and opaque and covers the top of the boots", "coat", "jacket", "mid"),
    "wall-w-whitedress": ("a woman in her mid-twenties, Thai, long straight dark hair",
                          [("the dress", ["g-white-dress-2"]), ("the ballet flats", ["g-ballet-flats-0", "g-ballet-flats-2"])],
                          "The dress has wide straps, a square neckline, a panelled bodice and a full skirt that ends at the middle of the calf: "
                          "its white cotton poplin is crisp and opaque and stands in deep folds", "turn", "", "deep"),
    "wall-w-dotskirt": ("a woman in her late twenties, Korean, long straight black hair with a soft fringe",
                        [("the cardigan, buttoned up and worn as a top", ["g-button-cardigan-1"]), ("the long skirt", ["g-dot-skirt-0", "g-dot-skirt-7"]), ("the sandals", ["g-kitten-sandals-1", "g-kitten-sandals-0"])],
                        "The cardigan ends at the waist of the skirt: its grey merino is fine, with small white buttons, the skirt is gathered at "
                        "the waist, full and long, close to the ankle: its black silk is matt and opaque, with large white dots", "smile", "", "pale"),
    "wall-m-charcoalsuit": ("a man in his early thirties, Pakistani, short black hair and a short neat beard",
                            [("the jacket, worn open", ["g-flannel-jacket-1", "g-flannel-jacket-3"]), ("the trousers", ["g-charcoal-trousers-2", "g-charcoal-trousers-3"]), ("the turtleneck", ["g-roll-neck-0"]), ("the shoes", ["g-derbies-1", "g-derbies-0"])],
                            "Jacket and trousers are one suit of the same charcoal flannel: the shoulders fit, the wool is soft and brushed, the "
                            "trousers have a single pleat, taper gently and break once on the shoes", "pocket", "", "pale"),
    "wall-m-blackcoat": ("a man in his early thirties, Eritrean, very short black hair, clean-shaven",
                         [("the long coat, worn open", ["g-black-overcoat-0", "g-black-overcoat-6"]), ("the jumper", ["g-cashmere-crewneck-7"]), ("the trousers", ["g-grey-flannels-0", "g-grey-flannels-2"]), ("the loafers", ["g-onyx-loafers-0", "g-onyx-loafers-1"])],
                         "The coat ends at the knee: its black double-faced wool is soft and matt and hangs straight, the cashmere is fine and "
                         "light grey, the grey flannel trousers keep their crease and break on the loafers", "coat", "coat", "light"),
    "wall-m-leatherjacket": ("a man in his late twenties, Samoan, curly dark hair tied back",
                       [("the leather jacket, worn open", ["g-work-leather-5", "g-work-leather-6"]), ("the T-shirt", ["g-soft-tee-6"]), ("the ecru corduroy trousers", ["g-cream-cords-0", "g-cream-cords-1"]), ("the lace-up boots", ["g-combat-boots-2", "g-combat-boots-0"])],
                       "The jacket ends at the hips: its black leather is heavy, with real grain and soft highlights, the corduroy shows its fine "
                       "ribs and stacks a little on the boots", "easy", "", "mid"),
    "wall-m-whiteshirt": ("a man in his late twenties, Nigerian with deep dark skin, a low fade",
                          [("the shirt, tucked in, its top button open", ["g-poplin-shirt-0", "g-poplin-shirt-1"]), ("the pleated trousers", ["g-wool-trousers-0", "g-wool-trousers-3"]), ("the loafers", ["g-suede-weejuns-1", "g-suede-weejuns-0"])],
                          "The white poplin is crisp, opaque and a little oversized, the black wool trousers are high-waisted and full and break "
                          "once on the loafers", "smile", "", "light"),
    "wall-m-fisherman": ("a man in his late twenties, Senegalese with deep dark skin, long locs tied half back",
                         [("the cable-knit cardigan, buttoned up", ["g-fisherman-cardigan-0", "g-fisherman-cardigan-1"]), ("the T-shirt, which only shows at the neck", ["g-white-tee-4"]), ("the pleated trousers", ["g-moleskin-trousers-4", "g-moleskin-trousers-5"]), ("the lace-up boots", ["g-mountain-boots-1", "g-mountain-boots-4"])],
                         "The cardigan ends at the hips: its undyed wool is thick, with raised cables, the ecru moleskin is dense and matt, full in "
                         "the leg, and stacks a little on the boots", "pocket", "", "deep"),
    "wall-m-snowflake": ("a man in his mid-twenties, Japanese, black hair parted in the middle and falling to his ears",
                         [("the hand-knitted jumper", ["g-snowflake-knit-0", "g-snowflake-knit-1"]), ("the corduroy trousers", ["g-black-cords-1", "g-black-cords-5"]), ("the Chelsea boots", ["g-suede-chelseas-1", "g-suede-chelseas-0"])],
                         "The jumper ends at the hips and keeps its pattern in its place, the white patterned yoke above and the black body below: "
                         "the merino is chunky, the black corduroy is wide, with clear ribs, and covers the top of the boots", "easy", "", "mid"),
    "wall-m-checkshirt": ("a man in his mid-twenties, Peruvian with light brown skin, dark curls",
                          [("the checked overshirt, worn open", ["g-check-overshirt-0", "g-check-overshirt-6"]), WHITE_TEE, ("the jeans", ["g-faded-jeans-0"]), ("the boots", ["g-chelsea-lug-2", "g-chelsea-lug-0"])],
                          "The overshirt ends at the hips: its cloth is thick and woven in a large black and ecru check that lines up across the "
                          "front, the washed black denim is straight and rests on the boots", "pocket", "", "light"),
    "wall-m-hoodie": ("a man in his mid-twenties, Taiwanese, bleached blond hair, dark at the roots",
                      [("the hooded sweatshirt, its hood down", ["g-black-hoodie-7"]), ("the cargo trousers", ["g-black-cargos-0"]), ("the trainers", ["g-suede-runners-2", "g-suede-runners-0"])],
                      "The black cotton fleece is thick, the faded black ripstop trousers are wide, with a large pocket on each thigh, and gather "
                      "softly on the trainers", "both", "sweatshirt", "pale"),
    "wall-m-blackdenim": ("a man in his mid-twenties, Mexican, a close buzz cut",
                          [("the denim jacket, worn open", ["g-black-denim-jacket-0", "g-black-denim-jacket-2"]), ("the T-shirt", ["g-grey-tee-0"]), ("the jeans", ["g-black-selvedge-4", "g-black-selvedge-6"]), ("the boots", ["g-zip-boots-1", "g-zip-boots-0"])],
                          "The jacket ends at the hips: its black denim is stonewashed and pale along the seams, the jeans are of a deeper black, "
                          "straight and sturdy, and stack a little on the boots", "easy", "", "pale"),
    "wall-m-parka": ("a man in his mid-twenties, Ivorian with deep brown skin, short twists",
                     [("the down parka, worn closed", ["g-down-parka-3", "g-down-parka-5"]), ("the sweatpants", ["g-terry-sweatpants-8"]), ("the white canvas trainers", ["g-canvas-trainers-4", "g-canvas-trainers-5"])],
                     "The parka ends at the hips: its white nylon is matt and softly padded, with four flapped pockets, dark snaps and a high "
                     "collar, the grey marl fleece of the trousers is thick and loose and gathers on the trainers", "both", "parka", "deep"),
    "wall-m-retropolo": ("a man in his mid-twenties, Algerian, short dark curls",
                         [("the short-sleeved knitted shirt, worn loose", ["g-retro-polo-0", "g-retro-polo-6"]), ("the pleated trousers", ["g-canvas-trousers-0", "g-canvas-trousers-2"]), ("the tassel loafers", ["g-lug-tassels-0", "g-lug-tassels-1"])],
                         "The shirt ends at the hips: its black jersey knit is smooth, with an ecru edge around the collar and two bands of fine "
                         "ecru embroidery down the front, the trousers are of a heavy ecru canvas and break on the loafers", "easy", "", "mid"),
    "wall-m-shorejacket": ("a man in his late twenties, Indian, long black hair in a low bun",
                           [("the denim jacket, worn open", ["g-shore-jacket-0", "g-shore-jacket-2"]), ("the long-sleeved top", ["g-waffle-top-1", "g-waffle-top-4"]), ("the work trousers", ["g-black-carpenter-0"]), ("the lace-up boots", ["g-huntsman-boots-1", "g-huntsman-boots-5"])],
                           "The jacket ends at the hips: its ecru denim is sturdy, with four patch pockets and metal buttons, the black waffle cotton "
                           "is thick, the washed black trousers have double knees and rest on the boots", "pocket", "", "deep"),
    "wall-m-houndstooth": ("a man in his late twenties, French, tousled brown hair",
                           [("the tweed blazer, worn open", ["g-houndstooth-blazer-1", "g-houndstooth-blazer-3"]), ("the shirt, tucked in, its collar buttoned down", ["g-white-oxford-shirt-m", "g-white-oxford-shirt-d"]), ("the raw jeans", ["g-dark-straight-jeans-m", "g-dark-straight-jeans-d"]), ("the loafers", ["g-penny-loafers-0", "g-penny-loafers-1"])],
                           "The blazer covers the hips: its wool is thick and dry, in a grey and black houndstooth, the oxford cotton is crisp, the "
                           "unwashed denim is dark and straight and breaks on the loafers", "pocket", "", "light"),
}


def job(name, who, products, falls, pose, setting):
    lines, refs = [], []
    for what, photos in products:
        n = len(refs) + 1
        more = "" if len(photos) == 1 else f" Image {n + 1} shows the same item again, closer or from another side."
        lines.append(f"Image {n} is {what}.{more}")
        refs = refs + photos
    parts = {"SUBJECT": f"{who} {SKIN}", "OUTFIT": "\n".join(lines) + f"\n{REAL}{falls}, with natural creases at the elbows, hips and knees.",
             "POSE": pose, "LIGHT": LIGHT, "SET AND FRAMING": setting}
    return {"id": name, "prompt": "\n\n".join([INTRO, *(f"{k}\n{v}" for k, v in parts.items()), END]), "refs": refs,
            "size": "1536x3072", "quality": "max", "format": "png", "model": "gpt-image-2.6-sunburst"}


if __name__ == "__main__":
    jobs = [job(name, f"An original, fictional adult model who resembles no real person: {person}, {BUILD}.", products, falls,
                POSES[pose].format(outer=outer), WALL_SET.format(paper=PAPER[paper]))
            for name, (person, products, falls, pose, outer, paper) in WALL.items()]
    pathlib.Path(__file__).with_name("jobs-v14.json").write_text(json.dumps(jobs, indent=1, ensure_ascii=False))
    print(len(jobs), "jobs")
