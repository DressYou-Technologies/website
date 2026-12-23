"""Writes jobs-v15.json (founder, 2026-12-23): the hero wall's 27 people, back on the first hero's soft coloured papers and
its rotation of four poses, in every style and many colours, and the try-ons and looks that smiled, made again calm.

Everyone has a fit, tall model's body and a calm face: nobody smiles. Same model, light and scale as v14. References as in v14.
An outfit has one colour that stands out at most: v13 was too colourful, v14 not enough."""
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).parent
sys.path.insert(0, str(HERE))  # -I drops the script's own folder
from jobs_v14 import END, INTRO, REAL, SKIN  # noqa: E402

BUILD = "tall, slim and fit, with a toned model's figure, long legs and a head about an eighth of the body's height"
CALM = "The face is calm and neutral, with the lips gently closed and relaxed: no smile, not even the start of one, and no frown. "
STANCE = "Posed like a calm e-commerce model, relaxed and natural: shoulders relaxed and level, head level. " + CALM
# The first hero's four poses (jobs_v2.py), in rotation.
POSES = {
    "neutral": "Standing front-on with the weight evenly on both feet, arms relaxed at the sides with a small gap from the body, "
               "soft hands, looking into the camera.",
    "contrapposto": "Standing front-on with the weight settled on one leg and the other knee softly bent, arms relaxed at the "
                    "sides with a small gap from the body, soft hands, looking into the camera.",
    "pocket": "Standing front-on, one hand resting loosely in a trouser pocket and the other arm relaxed at the side, the weight "
              "settled on one leg, looking into the camera.",
    "hands-front": "Standing at a very slight angle, both hands loosely together in front of the hips, feet close together, "
                   "looking into the camera.",
}
LIGHT = ("One very large soft window-like source from the upper left with a gentle fill from the right, so the face, the folds "
         "and the fabrics have shape and depth. Every seam and fold can be read, in dark clothes and in white ones. A soft natural "
         "shadow falls on the floor to the right of the shoes, darkest where the soles touch the ground.")
SET = ("A seamless paper backdrop in {paper}, lit with a soft, gradual falloff towards the edges. The floor is the same paper and "
       "runs into the wall without a visible horizon, texture or prop. Full length, feet included, the model centred and filling "
       "about 76% of the height, with the same clear space above the hair as below the soles, about an eighth of the picture each. "
       "Camera at hip height, straight on, natural proportions.")
PAPER = {"grey": "warm light grey", "oat": "soft oat beige", "stone": "warm stone", "sage": "pale muted sage green",
         "blue": "dusty powder blue", "blush": "powder blush pink", "sand": "light sand", "taupe": "soft taupe",
         "concrete": "cool pale concrete grey", "clay": "pale clay"}
WHITE_TEE = ("the T-shirt", ["g-white-tee-4"])
# id: (person; what each image is; how it is worn and falls; pose; paper)
WALL = {
    "wall-w-bluejeans": ("a woman in her early twenties, Japanese, a sleek black bob",
        [("the T-shirt, tucked in", ["g-white-pocket-tee-0"]), ("the jeans", ["g-blue-jeans-0"]), ("the ballet flats", ["g-bow-ballerinas-2", "g-bow-ballerinas-5"])],
        "The white cotton is thick and opaque, the mid-blue denim is straight and sturdy and ends just above the flats", "contrapposto", "grey"),
    "wall-w-glacierpolo": ("a woman in her early twenties, Black with deep brown skin, very long thin box braids",
        [("the knitted polo, its front tucked in", ["g-blue-knit-polo-6", "g-blue-knit-polo-7"]), ("the jeans", ["g-white-jeans-0"]), ("the trainers", ["g-navy-runners-2", "g-navy-runners-0"])],
        "The pale blue lambswool is soft and a little loose, the white denim is straight and opaque and rests on the trainers", "pocket", "blue"),
    "wall-w-fatigues": ("a woman in her early twenties, Filipina, long straight black hair",
        [("the sweatshirt", ["g-grey-sweatshirt-0"]), ("the cargo trousers", ["g-olive-cargo-0", "g-olive-cargo-4"]), ("the trainers", ["g-suede-runners-2", "g-suede-runners-0"])],
        "Streetwear: the grey marl fleece ends at the waist, the olive trousers are loose and long and gather on the trainers", "pocket", "sage"),
    "wall-w-putty": ("a woman in her mid-twenties, Indian, long black hair in a low bun",
        [("the T-shirt, tucked in", ["g-soft-tee-6"]), ("the trousers", ["g-putty-trousers-8"]), ("the loafers", ["g-saddle-loafers-1", "g-saddle-loafers-2"])],
        "Minimal: the black jersey is soft and matt, the wide pale wool trousers fall straight from the waist and rest on the loafers", "neutral", "sand"),
    "wall-w-yellowshirt": ("a woman in her early twenties, Swedish, a messy blonde bun",
        [("the shirt, tucked in, its top button open", ["g-yellow-shirt-1"]), ("the jeans", ["g-indigo-jeans-2", "g-indigo-jeans-3"]), ("the loafers", ["g-weejuns-2", "g-weejuns-6"])],
        "Preppy: the pale yellow poplin is crisp, the unwashed denim is dark and wide and breaks on the loafers", "contrapposto", "oat"),
    "wall-w-rubydress": ("a woman in her early twenties, Colombian, long dark curls",
        [("the dress", ["g-ruby-dress-0"]), ("the sandals", ["g-black-sandals-1", "g-black-sandals-0"])],
        "The dress has wide straps, a square neckline and a hem at the middle of the calf: the crêpe is thick, matt and opaque", "hands-front", "taupe"),
    "wall-w-longtrench": ("a woman in her mid-twenties, Egyptian, wearing a plain cream hijab, neatly draped over the neck",
        [("the long trench coat, worn open, its belt hanging loose at the back", ["g-belted-trench-9"]), ("the jumper, whose neckline is under the hijab", ["g-ivory-knit-4"]), ("the trousers", ["g-lou-trousers-2", "g-lou-trousers-3"]), ("the loafers", ["g-weejuns-2", "g-weejuns-6"])],
        "The coat reaches the lower calf, the ivory knit is thick and soft and covers the hips, the black trousers are wide and long", "neutral", "blush"),
    "wall-w-velvet": ("a woman in her early twenties, Senegalese with deep dark skin, very short natural hair, small gold hoops",
        [("the long dress", ["g-velvet-dress-4"]), ("the sandals", ["g-patent-sandals-2", "g-patent-sandals-0"])],
        "Evening: the dress has wide straps and a scoop neckline and falls to the ankle without clinging, so the sandals show: the "
        "black velvet is deep, soft and opaque and catches the light along its folds", "contrapposto", "clay"),
    "wall-w-greencoat": ("a woman in her late twenties, Dutch, a sleek platinum bob",
        [("the long coat, worn open with its belt hanging loose", ["g-green-coat-8"]), ("the turtleneck, tucked in", ["g-black-turtleneck-4"]), ("the trousers", ["g-lou-trousers-2", "g-lou-trousers-3"]), ("the ankle boots", ["g-pointed-boots-2", "g-pointed-boots-0"])],
        "The deep green wool coat reaches the lower calf and is dense and matt, the black trousers are wide and rest on the boots", "neutral", "concrete"),
    "wall-w-conker": ("a woman in her early twenties, Irish, long wavy copper hair and light freckles",
        [("the turtleneck jumper, its front tucked in", ["g-cable-turtleneck-0"]), ("the skirt", ["g-conker-skirt-6"]), ("the knee-high boots", ["g-tall-boots-2", "g-tall-boots-0"])],
        "The cream wool is thick, with raised cables and a folded collar, the skirt falls over the shaft of the suede boots", "hands-front", "stone"),
    "wall-w-pleats": ("a woman in her early twenties, Korean, long straight black hair with a fringe",
        [("the knitted polo, its front tucked in", ["g-navy-polo-jumper-2", "g-navy-polo-jumper-3"]), ("the pleated wrap skirt", ["g-cream-pleats-0"]), ("the loafers", ["g-weejuns-2", "g-weejuns-6"])],
        "Preppy: the navy knit is fine and dense, the cream skirt keeps its sharp pleats and falls to the lower calf", "contrapposto", "blue"),
    "wall-w-shearling": ("a woman in her early twenties, Ethiopian, a full natural afro, small gold studs",
        [("the leather jacket, worn open", ["g-shearling-jacket-0"]), ("the T-shirt, tucked in", ["g-white-pocket-tee-0"]), ("the jeans", ["g-faded-jeans-0"]), ("the ankle boots", ["g-tabac-boots-1", "g-tabac-boots-5"])],
        "The brown leather is supple, with a cream shearling collar, and ends at the waist, the faded blue denim is loose and rests on the boots", "pocket", "sand"),
    "wall-w-trackpants": ("a woman in her early twenties, Brazilian of mixed heritage, one long braided ponytail over the shoulder",
        [("the long-sleeved top, tucked in", ["g-cream-top-0", "g-cream-top-2"]), ("the piped trousers", ["g-satin-trousers-7"]), ("the trainers", ["g-suede-runners-2", "g-suede-runners-0"])],
        "Sporty: the ribbed cream top is fitted and opaque, the navy satin trousers are wide and fluid and rest on the trainers", "neutral", "concrete"),
    "wall-w-cardigan": ("a woman in her mid-twenties, Vietnamese, shoulder-length black hair tucked behind the ears",
        [("the cardigan, buttoned up and worn as a top", ["g-burgundy-cardigan-1"]), ("the jeans", ["g-offwhite-jeans-0", "g-offwhite-jeans-4"]), ("the shoes", ["g-mary-janes-1", "g-mary-janes-0"])],
        "The burgundy knit is fine and ends at the hips, the off-white denim is straight and opaque and ends just above the shoes", "hands-front", "oat"),
    "wall-m-blackpolo": ("a man in his early twenties, Italian, dark wavy hair pushed back",
        [("the knitted polo, tucked in", ["g-black-knit-polo-m", "g-black-knit-polo-d"]), ("the trousers", ["g-black-wide-trousers-m"]), ("the tassel loafers", ["g-lug-tassels-0", "g-lug-tassels-1"])],
        "Tailored: the knit is fine with a small structured check, the black wool trousers are pleated and wide and break on the loafers", "pocket", "grey"),
    "wall-m-stripedpolo": ("a man in his early twenties, Ghanaian with dark skin, short twists",
        [("the short-sleeved knitted polo, tucked in", ["g-striped-polo-5"]), ("the pleated trousers", ["g-canvas-trousers-0", "g-canvas-trousers-2"]), ("the loafers", ["g-suede-weejuns-1", "g-suede-weejuns-0"])],
        "The olive striped knit is soft and a little boxy, the heavy ecru canvas trousers are pleated and break on the loafers", "contrapposto", "oat"),
    "wall-m-greyknit": ("a man in his early twenties, Korean, middle-parted black hair",
        [("the jumper", ["g-grey-jumper-0", "g-grey-jumper-2"]), ("the ecru corduroy trousers", ["g-cream-cords-0", "g-cream-cords-1"]), ("the sneakers", ["g-white-sneakers-m"])],
        "Minimal: the grey cashmere is thick and soft and ends at the hips, the cream corduroy is wide and rests on the sneakers", "neutral", "sage"),
    "wall-m-navyovershirt": ("a man in his mid-twenties, Pakistani, short black hair and a neat short beard",
        [("the overshirt, worn open", ["g-navy-overshirt-m", "g-navy-overshirt-d"]), WHITE_TEE, ("the pleated trousers", ["g-moleskin-trousers-4", "g-moleskin-trousers-5"]), ("the loafers", ["g-brown-loafers-m"])],
        "Smart casual: the navy cotton is sturdy and ends at the hips, the ecru moleskin trousers break on the brown suede loafers", "pocket", "sand"),
    "wall-m-shearlingcoat": ("a man in his early twenties, British, tousled brown hair",
        [("the double-breasted shearling coat, worn open", ["g-shearling-coat-0"]), ("the jumper", ["g-grey-crewneck-m", "g-grey-crewneck-d"]), ("the raw jeans", ["g-dark-straight-jeans-m", "g-dark-straight-jeans-d"]), ("the boots", ["g-snuff-boots-1", "g-snuff-boots-4"])],
        "The camel coat covers the hips and is thick and warm, the unwashed denim is dark and straight and rests on the suede boots", "neutral", "taupe"),
    "wall-m-denimjacket": ("a man in his early twenties, Samoan, black curly hair tied back",
        [("the denim jacket, worn open", ["g-denim-coat-0", "g-denim-coat-4"]), WHITE_TEE, ("the fatigue trousers", ["g-olive-fatigue-0", "g-olive-fatigue-5"]), ("the white canvas trainers", ["g-canvas-trainers-4", "g-canvas-trainers-5"])],
        "Casual: the denim is sturdy and ends at the hips, the army green trousers are relaxed and rest on the trainers", "contrapposto", "blue"),
    "wall-m-yellowhoodie": ("a man in his early twenties, Mexican, a close buzz cut, a small silver hoop earring",
        [("the hooded sweatshirt, its hood down", ["g-yellow-hoodie-0", "g-yellow-hoodie-2"]), ("the work trousers", ["g-black-carpenter-0"]), ("the trainers", ["g-suede-trainers-0", "g-suede-trainers-4"])],
        "Streetwear: the washed fleece is thick and loose, the washed black trousers are wide with double knees and stack on the trainers", "pocket", "concrete"),
    "wall-m-rustsuede": ("a man in his early twenties, Jamaican with deep brown skin, long locs tied back",
        [("the suede jacket, worn open", ["g-rust-jacket-0", "g-rust-jacket-2"]), WHITE_TEE, ("the raw jeans", ["g-raw-jeans-0", "g-raw-jeans-3"]), ("the shoes", ["g-brown-derbies-0", "g-brown-derbies-3"])],
        "The rust suede is thick with a dry nap and ends at the hips, the dark denim is straight and breaks on the shoes", "pocket", "clay"),
    "wall-m-flannelsuit": ("a man in his mid-twenties, Somali with dark skin, close-cropped hair",
        [("the jacket, worn open", ["g-flannel-jacket-1", "g-flannel-jacket-3"]), WHITE_TEE, ("the trousers", ["g-charcoal-trousers-2", "g-charcoal-trousers-3"]), ("the loafers", ["g-onyx-loafers-0", "g-onyx-loafers-1"])],
        "Jacket and trousers make one relaxed charcoal suit: the wool flannel is soft and brushed, the trousers have one pleat and break on the loafers", "neutral", "stone"),
    "wall-m-leather": ("a man in his early twenties, Moroccan, short dark curls",
        [("the leather jacket, worn open", ["g-work-leather-5", "g-work-leather-6"]), WHITE_TEE, ("the jeans", ["g-washed-jeans-0", "g-washed-jeans-3"]), ("the boots", ["g-zip-boots-1", "g-zip-boots-0"])],
        "Rock: the black leather is thick with soft highlights and ends at the hips, the washed blue denim falls over the boots", "contrapposto", "blush"),
    "wall-m-cordcoat": ("a man in his early twenties, Indian, long dark hair tied back in a low bun",
        [("the double-breasted corduroy jacket, worn open", ["g-cord-coat-1", "g-cord-coat-3"]), ("the chambray shirt, worn loose", ["g-chambray-shirt-0", "g-chambray-shirt-2"]), ("the ecru jeans", ["g-carpenter-jeans-0"]), ("the boots", ["g-lace-boots-0", "g-lace-boots-1"])],
        "Workwear: the brown corduroy covers the hips, the chambray is soft and pale, the ecru denim is wide and rests on the boots", "pocket", "stone"),
    "wall-m-camo": ("a man in his early twenties, Chinese, short bleached blond hair with dark roots",
        [("the camouflage jacket, worn open", ["g-camo-jacket-0", "g-camo-jacket-3"]), ("the T-shirt", ["g-grey-tee-0"]), ("the jeans", ["g-black-selvedge-4", "g-black-selvedge-6"]), ("the white canvas trainers", ["g-canvas-trainers-4", "g-canvas-trainers-5"])],
        "Streetwear: the jacket is light and boxy and ends at the hips, the black denim is straight and stacks on the trainers", "contrapposto", "sage"),
    "wall-m-rugby": ("a man in his early twenties, Nigerian with dark skin, a low fade haircut",
        [("the rugby shirt, worn loose", ["g-red-rugby-2", "g-red-rugby-4"]), ("the wool trousers", ["g-navy-officer-0", "g-navy-officer-4"]), ("the loafers", ["g-brown-loafers-m"])],
        "Preppy: the striped cotton is heavy with a white collar, the navy wool trousers are straight and break on the suede loafers", "neutral", "blush"),
}
# The ones that smiled: their own prompt again, with a calm face.
CALMER = ["render-m-oxford", "render-w-knit", "render-w-shirt", "look-w-cornflower", "look-w-skirtevening", "look-w-yellow"]


def job(person, products, falls, pose, paper):
    lines, refs = [], []
    for what, photos in products:
        n = len(refs) + 1
        lines.append(f"Image {n} is {what}." + ("" if len(photos) == 1 else f" Image {n + 1} shows the same item again, closer or from another side."))
        refs = refs + photos
    parts = {"SUBJECT": f"An original, fictional adult model who resembles no real person: {person}, {BUILD}. {SKIN}",
             "OUTFIT": "\n".join(lines) + f"\n{REAL}{falls}, with natural creases at the elbows, hips and knees.",
             "POSE": STANCE + POSES[pose], "LIGHT": LIGHT, "SET AND FRAMING": SET.format(paper=PAPER[paper])}
    return {"prompt": "\n\n".join([INTRO, *(f"{k}\n{v}" for k, v in parts.items()), END]), "refs": refs,
            "size": "1536x3072", "quality": "max", "format": "png", "model": "gpt-image-2.6-sunburst"}


def calmer(entry):
    prompt = entry["prompt"]
    for smile in ("a natural, warm smile into the camera.", "the start of a natural smile."):
        prompt = prompt.replace(smile, "a calm and confident look into the camera. " + CALM.strip())
    assert prompt != entry["prompt"]
    return {"id": entry["id"], "prompt": prompt, "refs": entry["refs"], "size": entry["size"], "quality": "max", "format": "png", "model": entry["model"]}


if __name__ == "__main__":
    manifest = json.loads((HERE.parent.parent / "src/assets/manifest.json").read_text())
    jobs = [{"id": name, **job(*look)} for name, look in WALL.items()] + [calmer(manifest[name]) for name in CALMER if "smile" in manifest[name]["prompt"]]
    pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else HERE / "jobs-v15.json").write_text(json.dumps(jobs, indent=1, ensure_ascii=False))
    print(len(jobs), "jobs")
