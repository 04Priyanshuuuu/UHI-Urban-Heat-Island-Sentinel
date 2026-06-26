from pathlib import Path
import sys

BASE_DIR = Path(__file__).resolve().parent.parent.parent.parent

sys.path.append(str(BASE_DIR / "ml-training"))

from shap_analysis import generate_shap_values


def get_shap_values():
    return generate_shap_values()