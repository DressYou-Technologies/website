"""Writes jobs-v13.json (founder, 2026-12-22): the home page's people made again the way v12 made the information pages':
the hero wall's 27 and the two twins' 11 try-ons, at the model's best quality, each dressed in real products.

A reference is a shop's own photo of the product alone: <garment id>-<the shop's number for that photo>, or for the home
page's own items -m, the cutout laid on grey, and -d, a detail cut from the shop's photo at full size.
src/assets/manifest.json names every product and its page. Each twin's first picture starts from the twin of v6, then every
other one from that first picture."""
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
WALL_SET = ("A seamless paper backdrop in {paper}, lit with a soft, gradual falloff towards the edges. The floor is the same paper "
            "and runs into the wall without a visible horizon, texture or prop. Full length, feet included, the model centred and "
            "filling about 76% of the height, with the same clear space above the hair as below the soles, about an eighth of the "
            "picture each. Camera at hip height, straight on, natural proportions.")
TWIN_SET = ("A seamless warm light grey paper backdrop close to #e9e8e5, lit with a soft, gradual falloff towards the edges. The "
            "floor is the same paper and runs into the wall without a visible horizon, texture or prop. Full length, feet "
            "included, the model centred and filling about 84% of the height, with the same clear space above the hair as below "
            "the soles. Camera at hip height, straight on, natural proportions.")
END = ("Natural colour, fine tonal detail, no colour cast, no HDR look. No text, no watermark, no props, no added accessories.")
PAPER = {"grey": "a warm light grey close to #e6e5e2", "stone": "a pale stone close to #dcd8d0", "oat": "a pale oat close to #e8e0d3",
         "sand": "a pale warm sand close to #e7dcc9", "clay": "a pale clay pink close to #e6d5ca", "blush": "a pale dusty pink close to #ecdedb",
         "taupe": "a soft light taupe close to #d8d0c8", "sage": "a pale sage green close to #dbe1d6", "blue": "a pale powder blue close to #d9e1e9",
         "concrete": "a cool light grey close to #d8dadb"}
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
    "even": "Standing straight and relaxed, front-on, the weight even on both feet, arms loose at the sides, a calm look into "
            "the camera.",
}
WHITE_TEE, WIDE = ("the T-shirt", ["g-white-tee-4"]), ("the trousers", ["g-black-wide-trousers-m"])
ECRU, LOAFERS = ("the ecru trousers", ["g-ecru-trousers-m", "g-ecru-trousers-d"]), ("the loafers", ["g-brown-loafers-m"])
SNEAKERS, CHELSEA = ("the sneakers", ["g-white-sneakers-m"]), ("the Chelsea boots", ["g-chelsea-boots-m"])
# id: (person; what each image is; how it is worn and falls; pose; its pocketed layer; paper)
WALL = {
    "wall-w-redblazer": ("a woman in her mid-twenties, Chinese, a sleek black chin-length bob",
                         [("the blazer, worn open", ["g-red-blazer-0", "g-red-blazer-3"]), ("the T-shirt, tucked in", ["g-white-pocket-tee-0"]), ("the jeans", ["g-white-jeans-0"]), ("the flat shoes", ["g-patent-flats-2", "g-patent-flats-0"])],
                         "The blazer is a little oversized and covers the hips: its brushed wool is thick and matt, the white denim "
                         "is sturdy, straight and opaque and ends just above the pointed patent flats", "easy", "", "grey"),
    "wall-w-plaidcoat": ("a woman in her early thirties, Finnish, a blunt platinum blonde bob",
                         [("the checked wool jacket, worn closed with its tall collar standing", ["g-plaid-coat-4"]), ("the trousers", ["g-graphite-trousers-4"]), ("the ankle boots", ["g-ankle-boots-1", "g-ankle-boots-2"])],
                         "The jacket ends below the hips: its wool is thick, brushed and hairy, the check lines up across the front, "
                         "the wide trousers fall straight and rest on the boots", "coat", "jacket", "blush"),
    "wall-w-handknit": ("a woman in her mid-twenties, Black with deep brown skin, very long thin box braids",
                        [("the hand-knitted jacket, zipped up to the chest", ["g-handknit-0", "g-handknit-2", "g-handknit-3"]), ("the jeans", ["g-indigo-jeans-2", "g-indigo-jeans-3"]), ("the trainers", ["g-suede-runners-2", "g-suede-runners-0"])],
                        "The jacket ends at the hips and keeps every colour block of its photo in its place: the knit is chunky, the "
                        "unwashed denim is dark, wide and stiff and rests on the trainers", "pocket", "", "blue"),
    "wall-w-rubydress": ("a woman in her late twenties, Venezuelan, long dark curly hair",
                         [("the dress", ["g-ruby-dress-0"]), ("the sandals", ["g-black-sandals-1", "g-black-sandals-0"])],
                         "The dress has wide straps, a square neckline and a hem at the middle of the calf: the crêpe is thick, matt "
                         "and opaque and falls straight without clinging", "turn", "", "taupe"),
    "wall-w-greencoat": ("a woman in her late twenties, Egyptian, wearing a plain light grey hijab, neatly draped over the neck",
                         [("the long coat, worn open with its belt hanging loose", ["g-green-coat-8"]), ("the jumper, whose neckline is under the hijab", ["g-ivory-knit-4"]), ("the trousers", ["g-putty-trousers-8"]), ("the flat shoes", ["g-grey-flats-1", "g-grey-flats-2"])],
                         "The coat reaches the middle of the calf, with full raglan sleeves: its cotton is dry and crisp, the knit is "
                         "soft, the high-waisted wool trousers curve out at the leg and end above the shoes", "coat", "coat", "clay"),
    "wall-w-shearling": ("a woman in her late twenties, Ethiopian, a full round afro",
                         [("the leather jacket, worn open", ["g-shearling-jacket-0"]), ("the T-shirt, tucked in", ["g-white-tee-4"]), ("the jeans", ["g-washed-jeans-0", "g-washed-jeans-3"]), ("the ankle boots", ["g-tabac-boots-1", "g-tabac-boots-5"])],
                         "The jacket ends at the hips with its black knitted band and keeps its cream shearling collar: the leather is "
                         "supple with real grain, the washed denim falls straight over the boots", "pocket", "", "sand"),
    "wall-w-anorak": ("a woman in her mid-twenties, Thai, long straight dark hair",
                      [("the hooded anorak, its hood down", ["g-anorak-4"]), ("the piped trousers", ["g-satin-trousers-7"]), ("the trainers", ["g-navy-runners-2", "g-navy-runners-0"])],
                      "The anorak is short and full and gathers at its hem: its cotton is crisp with a faint sheen, the satin of the "
                      "wide trousers is heavy and fluid and rests on the trainers", "step", "", "concrete"),
    "wall-w-honeydress": ("a woman in her late twenties, Ugandan with deep dark skin, very short natural hair, small plain gold hoops",
                          [("the checked dress", ["g-honey-dress-5"]), ("the boots", ["g-tall-boots-2", "g-tall-boots-0"])],
                          "The dress has wide straps, a fitted bodice and a full pleated skirt that ends at the middle of the calf, over "
                          "the shaft of the boots: the wool is matt and opaque and keeps its pleats", "step", "", "blue"),
    "wall-w-creampleats": ("a woman in her mid-twenties, Sri Lankan, dark hair in a low bun",
                           [("the knitted polo, its front tucked in", ["g-blue-knit-polo-6", "g-blue-knit-polo-7"]), ("the pleated wrap skirt", ["g-cream-pleats-0"]), ("the loafers", ["g-saddle-loafers-1", "g-saddle-loafers-2"])],
                           "The skirt falls close to the ankle: the lambswool is thick and ribbed, the fine pleats are sharp and "
                           "opaque and open a little with the pose", "turn", "", "oat"),
    "wall-w-suedeskirt": ("a woman in her late twenties, Irish, long wavy copper hair and freckles",
                          [("the jumper, its front tucked in", ["g-cream-cable-0", "g-cream-cable-1"]), ("the suede skirt", ["g-suede-skirt-9"]), ("the knee-high boots", ["g-henry-boots-2", "g-henry-boots-0"])],
                          "The skirt ends below the knee, over the shaft of the boots: the wool is thick with raised ribs, the suede of "
                          "the skirt has nap and weight, the suede of the boots is dark", "easy", "", "sage"),
    "wall-w-greencardigan": ("a woman in her late twenties, Korean, long straight black hair with a soft fringe",
                             [("the cardigan, buttoned up and worn as a top", ["g-green-cardigan-0", "g-green-cardigan-1"]), ("the skirt", ["g-conker-skirt-6"]), ("the loafers", ["g-oxblood-loafers-1", "g-oxblood-loafers-3"])],
                             "The cardigan ends at the waist of the skirt: its Shetland wool is thick, with clear cables, the skirt has "
                             "deep pleats and falls to the lower calf", "smile", "", "blush"),
    "wall-w-burgundysuit": ("a woman in her early thirties, Filipina, shoulder-length black hair",
                            [("the double-breasted blazer, worn open", ["g-burgundy-blazer-2", "g-burgundy-blazer-3"]), ("the trousers", ["g-burgundy-trousers-2", "g-burgundy-trousers-3"]), ("the long-sleeved top, tucked in", ["g-cream-top-0", "g-cream-top-2"]), ("the satin shoes", ["g-satin-pumps-2", "g-satin-pumps-0"])],
                            "Blazer and trousers are one suit of the same burgundy wool: the shoulders are clean, the trousers are wide, "
                            "pleated and long, so that only the toes of the shoes show", "pocket", "", "stone"),
    "wall-w-fairisle": ("a woman in her late twenties, Swedish, blonde hair loosely pinned up",
                        [("the jumper", ["g-blue-fairisle-3"]), ("the corduroy trousers", ["g-sand-cords-2", "g-sand-cords-3"]), ("the lace-up boots", ["g-shearling-boots-2", "g-shearling-boots-0"])],
                        "The jumper ends at the hips: its wool is thick, with cables and a sharp patterned yoke, the fine corduroy falls "
                        "straight over the top of the boots, whose shearling edge shows", "smile", "", "oat"),
    "wall-w-orangerugby": ("a woman in her mid-twenties, Brazilian with light brown skin, one long braided ponytail over a shoulder",
                           [("the rugby shirt, its front tucked in", ["g-orange-rugby-1"]), ("the trousers", ["g-aviator-trousers-0", "g-aviator-trousers-5"]), ("the canvas trainers", ["g-canvas-trainers-0", "g-canvas-trainers-1"])],
                           "The jersey is heavy with a white woven collar, the cotton of the trousers is sturdy and washed, with its "
                           "zipped pockets, and rests on the trainers", "step", "", "grey"),
    "wall-m-rustjacket": ("a man in his late twenties, Senegalese with deep dark skin, long locs tied half back",
                          [("the suede jacket, worn open", ["g-rust-jacket-0", "g-rust-jacket-2"]), WHITE_TEE, ("the cargo trousers", ["g-fatigue-trousers-0", "g-fatigue-trousers-3"]), ("the boots", ["g-hiking-boots-1", "g-hiking-boots-4"])],
                          "The jacket ends at the hips: its suede is heavy, with nap and pale stitching, the cotton trousers are "
                          "straight and break on the boots", "easy", "", "sage"),
    "wall-m-tweedsuit": ("a man in his early thirties, Eritrean, very short black hair, clean-shaven",
                         [("the jacket, worn open", ["g-tweed-jacket-0", "g-tweed-jacket-3"]), ("the trousers", ["g-tweed-trousers-0", "g-tweed-trousers-4"]), ("the jumper", ["g-ecru-knit-1", "g-ecru-knit-3"]), ("the shoes", ["g-suede-derbies-0", "g-suede-derbies-1"])],
                         "Jacket and trousers are one suit of the same checked tweed: the shoulders fit, the wool is dry and thick, the "
                         "trousers keep their crease and break once on the shoes", "pocket", "", "oat"),
    "wall-m-patchknit": ("a man in his mid-twenties, Japanese, black hair parted in the middle and falling to his ears",
                         [("the hand-knitted jumper", ["g-patch-knit-0", "g-patch-knit-2"]), ("the corduroy trousers", ["g-navy-cords-0", "g-navy-cords-2"]), ("the shoes", ["g-brown-derbies-0", "g-brown-derbies-3"])],
                         "The jumper ends at the hips and keeps every pattern of its photo in its place: the merino is chunky, the washed "
                         "corduroy is wide and soft and rests on the shoes", "pocket", "", "concrete"),
    "wall-m-yellowhoodie": ("a man in his mid-twenties, Mexican, a close buzz cut",
                            [("the hooded sweatshirt, its hood down", ["g-yellow-hoodie-0", "g-yellow-hoodie-2"]), ("the two-tone jeans", ["g-patch-jeans-0"]), ("the trainers", ["g-black-runners-4", "g-black-runners-0"])],
                            "The washed cotton fleece is thick and faded at the seams, the jeans are wide with a raw frayed hem that ends "
                            "just above the trainers", "both", "sweatshirt", "blue"),
    "wall-m-stripedpolo": ("a man in his mid-twenties, Ivorian with deep brown skin, short twists",
                           [("the short-sleeved knitted polo, tucked in", ["g-striped-polo-5"]), ("the pleated trousers", ["g-taupe-trousers-0", "g-taupe-trousers-3"]), ("the loafers", ["g-penny-loafers-0", "g-penny-loafers-1"])],
                           "The knit is fine and matt with even stripes, the wool of the trousers has a tiny houndstooth, is full at the "
                           "hip and breaks once on the loafers", "easy", "", "clay"),
    "wall-m-shearlingcoat": ("a man in his late twenties, French, tousled brown hair",
                             [("the double-breasted shearling coat, worn open", ["g-shearling-coat-0"]), ("the jumper", ["g-navy-jumper-0"]), ("the raw jeans", ["g-raw-jeans-0", "g-raw-jeans-3"]), ("the boots", ["g-suede-boots-0", "g-suede-boots-1"])],
                             "The coat ends at the middle of the thigh: its suede is thick and golden, with cream shearling at the collar "
                             "and the edges, the raw denim is dark and straight with yellow stitching", "coat", "coat", "blue"),
    "wall-m-skijacket": ("a man in his mid-twenties, Peruvian with light brown skin, dark curls",
                         [("the quilted jacket, zipped up to the chest", ["g-ski-jacket-2", "g-ski-jacket-1"]), ("the pleated trousers", ["g-suit-trousers-0", "g-suit-trousers-4"]), ("the white canvas trainers", ["g-canvas-trainers-4", "g-canvas-trainers-5"])],
                         "The jacket ends at the waist with its navy knitted band: its shell is matt and lightly padded, the grey wool "
                         "trousers keep their crease and rest on the trainers", "pocket", "", "grey"),
    "wall-m-denimset": ("a man in his late twenties, Samoan, curly dark hair tied back",
                        [("the denim jacket, worn open", ["g-denim-shore-0", "g-denim-shore-3"]), WHITE_TEE, ("the denim trousers", ["g-denim-pant-0", "g-denim-pant-3"]), ("the shoes", ["g-lace-derbies-0", "g-lace-derbies-3"])],
                        "The jacket ends at the hips: its raw denim is dark and stiff with pale stitching, the denim of the trousers is a "
                        "clearer blue, wide and soft, and breaks on the shoes", "easy", "", "sand"),
    "wall-m-leather": ("a man in his mid-twenties, Algerian, short dark curls",
                       [("the leather jacket, worn open", ["g-leather-bomber-0", "g-leather-bomber-4"]), ("the knitted polo", ["g-burgundy-polo-0", "g-burgundy-polo-2"]), ("the trousers", ["g-charcoal-trousers-2", "g-charcoal-trousers-3"]), ("the boots", ["g-chelsea-lug-2", "g-chelsea-lug-0"])],
                       "The jacket ends at the hips with its black knitted band: the leather is supple with real grain and soft "
                       "highlights, the merino is fine, the flannel trousers taper and rest on the boots", "coat", "jacket", "blush"),
    "wall-m-checkjacket": ("a man in his early thirties, Pakistani, short black hair and a short neat beard",
                           [("the checked jacket, worn unzipped", ["g-buffalo-jacket-0", "g-buffalo-jacket-3"]), WHITE_TEE, ("the corduroy trousers", ["g-cream-cords-0", "g-cream-cords-1"]), ("the boots", ["g-snuff-boots-1", "g-snuff-boots-4"])],
                           "The jacket ends at the hips: its Donegal wool is dry, thick and flecked, the corduroy shows its fine ribs and "
                           "stacks a little on the boots", "easy", "", "sage"),
    "wall-m-cordcoat": ("a man in his late twenties, Indian, long black hair in a low bun",
                        [("the double-breasted corduroy jacket, worn open", ["g-cord-coat-1", "g-cord-coat-3"]), ("the chambray shirt, worn loose", ["g-chambray-shirt-0", "g-chambray-shirt-2"]), ("the ecru jeans", ["g-carpenter-jeans-0"]), ("the boots with red laces", ["g-lace-boots-0", "g-lace-boots-1"])],
                        "The jacket covers the hips: its corduroy is deep brown and velvety, the chambray is light and soft, the ecru "
                        "denim is sturdy and straight and rests on the boots", "pocket", "", "stone"),
    "wall-m-camo": ("a man in his mid-twenties, Taiwanese, bleached blond hair, dark at the roots",
                    [("the camouflage jacket, worn open", ["g-camo-jacket-0", "g-camo-jacket-3"]), ("the T-shirt", ["g-soft-tee-6"]), ("the work trousers", ["g-black-carpenter-0"]), ("the shoes", ["g-slim-sneakers-2", "g-slim-sneakers-0"])],
                    "The jacket ends at the hips: its cotton mesh is light and porous with cream tape along the zip, the black denim is "
                    "washed, wide and sturdy and rests on the shoes", "both", "jacket", "taupe"),
    "wall-m-jacquard": ("a man in his late twenties, Nigerian with deep dark skin, a low fade",
                        [("the jacquard jumper", ["g-jacquard-knit-0", "g-jacquard-knit-3"]), ("the wool trousers", ["g-navy-officer-0", "g-navy-officer-4"]), ("the loafers", ["g-tassel-loafers-5", "g-tassel-loafers-3"])],
                        "The jumper ends at the hips: its wool is thick with a sharp pattern, a cream collar and red edges, the wide "
                        "trousers fall straight and break on the loafers", "smile", "", "clay"),
}
WOMAN = "render-w-coat"
MAN = "render-m-polo"
TWINS = {
    WOMAN: ("v6/render-w-coat", [("the coat, worn open", ["g-zara-coat-m"]), ("the turtleneck, tucked in", ["g-black-turtleneck-4"]), WIDE, ("the ankle boots", ["g-ankle-boots-1", "g-ankle-boots-2"])],
            "The coat reaches the middle of the calf: its brown wool is dense and slightly hairy, the merino is fine, the pleated "
            "trousers are wide and long and rest on the boots", "easy"),
    "render-w-shirt": (WOMAN, [("the skirt", ["g-black-satin-skirt-4"]), ("the shirt", ["g-white-oxford-shirt-m", "g-white-oxford-shirt-d"]), ("the flat shoes", ["g-patent-flats-2", "g-patent-flats-0"])],
                       "The shirt is worn loose with one side of its front tucked in, its sleeves rolled to the elbow and its top two "
                       "buttons open: the oxford cotton is crisp and opaque, the bias-cut satin falls long, close to the ankle, with a "
                       "soft sheen", "turn"),
    "render-w-trench": (WOMAN, [("the trench coat, worn open with its belt hanging loose", ["g-trench-m", "g-trench-d"]), ("the top, tucked in", ["g-white-tank-m"]), ECRU, LOAFERS],
                        "The coat ends below the knee: its gabardine is dense and crisp, the ribbed cotton of the top is opaque, the wide "
                        "trousers cross over at the front and rest on the loafers", "pocket"),
    "render-w-turtleneck": (WOMAN, [("the turtleneck", ["g-taupe-sweater-m", "g-taupe-sweater-d"]), WIDE, CHELSEA],
                            "The turtleneck ends at the hips, its front tucked in: the wool is soft and speckled, the pleated trousers are "
                            "wide and long and rest on the boots", "pocket"),
    "render-w-slipdress": (WOMAN, [("the long dress", ["g-champagne-dress-2", "g-champagne-dress-3"]), ("the sandals", ["g-silver-sandals-2", "g-silver-sandals-0"])],
                           "An elegant evening guest: the dress falls straight from thin straps to the ankle, so the sandals show: the "
                           "satin is thick, opaque and fluid, a very pale pink, with a soft sheen", "even"),
    "render-w-knit": (WOMAN, [("the jumper", ["g-red-jumper-3"]), ("the pinstriped trousers", ["g-pinstripe-trousers-m", "g-pinstripe-trousers-d"]), SNEAKERS],
                      "The jumper ends at the hips: its cashmere is soft with a light halo of fibres, the navy wool of the trousers has "
                      "fine, straight stripes, is wide and pleated and rests on the sneakers", "smile"),
    MAN: ("v6/render-m-polo", [("the knitted polo, tucked in", ["g-black-knit-polo-m", "g-black-knit-polo-d"]), ECRU, LOAFERS],
          "The polo has a small two-button placket and a fine check knit, black on black, the wide trousers cross over at the front, fall straight and "
          "break on the loafers", "easy"),
    "render-m-overshirt": (MAN, [("the overshirt, worn open", ["g-navy-overshirt-m", "g-navy-overshirt-d"]), ("the jumper", ["g-grey-crewneck-m", "g-grey-crewneck-d"]), WIDE, CHELSEA],
                           "The overshirt covers the hips: its cotton twill is sturdy with worn seams, the knit is thick and flecked, the "
                           "pleated trousers are wide and break on the boots", "pocket"),
    "render-m-coat": (MAN, [("the long coat, worn open", ["g-brown-coat-m", "g-brown-coat-d"]), ("the knitted polo, tucked in", ["g-black-knit-polo-m", "g-black-knit-polo-d"]), ECRU, SNEAKERS],
                      "The coat reaches below the knee: its dark brown wool is dense, the polo has a small two-button placket and a fine check knit, the wide "
                      "trousers cross over at the front and rest on the sneakers", "easy"),
    "render-m-crewneck": (MAN, [("the jumper", ["g-grey-crewneck-m", "g-grey-crewneck-d"]), ("the jeans", ["g-dark-straight-jeans-m", "g-dark-straight-jeans-d"]), SNEAKERS],
                          "The jumper ends at the hips: the knit is thick and flecked, the raw denim is dark, stiff and straight with copper "
                          "stitching and rests on the sneakers", "pocket"),
    "render-m-oxford": (MAN, [("the shirt, tucked in, its top button open", ["g-white-oxford-shirt-m", "g-white-oxford-shirt-d"]), WIDE, ("the loafers", ["g-penny-loafers-0", "g-penny-loafers-1"])],
                        "The oxford cotton is crisp and opaque with a buttoned-down collar, the pleated trousers are wide, fall straight and "
                        "break on the loafers", "smile"),
}


def job(name, refs, who, products, falls, pose, setting, size):
    lines = []
    for what, photos in products:
        n = len(refs) + 1
        more = {1: "", 2: f" Image {n + 1} shows the same item again, closer or from another side.",
                3: f" Images {n + 1} and {n + 2} show the same item again, closer."}[len(photos)]
        lines.append(f"Image {n} is {what}.{more}")
        refs = refs + photos
    parts = {"SUBJECT": f"{who} {SKIN}", "OUTFIT": "\n".join(lines) + f"\n{REAL}{falls}, with natural creases at the elbows, hips and knees.",
             "POSE": pose, "LIGHT": LIGHT, "SET AND FRAMING": setting}
    return {"id": name, "prompt": "\n\n".join([INTRO, *(f"{k}\n{v}" for k, v in parts.items()), END]), "refs": refs,
            "size": size, "quality": "max", "format": "png", "model": "gpt-image-2.6-sunburst"}


jobs = [job(name, [], f"An original, fictional adult model who resembles no real person: {person}, {BUILD}.", products, falls,
            POSES[pose].format(outer=outer), WALL_SET.format(paper=PAPER[paper]), "1536x3072")
        for name, (person, products, falls, pose, outer, paper) in WALL.items()]
jobs += [job(name, [first], SAME, products, falls, POSES[pose], TWIN_SET, "1536x2048")
         for name, (first, products, falls, pose) in TWINS.items()]
pathlib.Path(__file__).with_name("jobs-v13.json").write_text(json.dumps(jobs, indent=1, ensure_ascii=False))
print(len(jobs), "jobs")
