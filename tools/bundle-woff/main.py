import json
from os import stat
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont

# Currenly there is no need of the customization so the arguments are hardcoded.
# TODO: Maybe use command line arguments

ORIGINAL_WOFF_FONT = "./assets/RedditSans-Regular.woff2"
GLYPH_JSON = "./src/components/pages/topics/adv2026/assets/text.json"
SUBSET_FONT_DEST = "./public/s/adv2026/RedditSans-Regular-Adv2026Sub.woff"

def main():
    REPO_ROOT: Path = Path(__file__).resolve().parent \
        .parent.parent

    ttfont = REPO_ROOT.joinpath(ORIGINAL_WOFF_FONT)
    print(f":: Loading font [{stat(ttfont).st_size} bytes]")

    font = TTFont(ttfont)

    sub = Subsetter(options=Options(
        layout_features=["kern"],
        hinting=False,
        desubroutinize=True,
        drop_tables=["GSUB", "GDEF", "FFTM", "DSIG", "LTSH", "hdmx", "VDMX", "gasp", "PCLT", "meta", "vhea", "vmtx"],
        # Emptying this breaks Drei
        name_IDs=[0, 1, 2, 13, 14],
        name_legacy=False,
        notdef_outline=False,
        glyph_names=False,
    ))

    print(":: Loading used glyphs")
    with open(REPO_ROOT.joinpath(GLYPH_JSON), mode="r") as f:
        glyph_json = json.load(f)

    labels: dict[str, str] = glyph_json["labels"]
    label_chars = "".join(list(labels.values())) + "?"
    charset = "".join(sorted(set(label_chars)))

    print(f":: {len(charset)} chars are used [{charset}] ('?' is added for missing glyph)")

    sub.populate(text=charset)
    sub.subset(font)

    print(":: Subsetted font")

    new_font = REPO_ROOT.joinpath(SUBSET_FONT_DEST)
    font.flavor = "woff"
    font.save(new_font)

    print(f":: Saved! [{stat(new_font).st_size} bytes]")


if __name__ == "__main__":
    main()
