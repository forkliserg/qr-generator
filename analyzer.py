import json
import numpy as np
import sympy as sp


def analyze_function(expr_str: str, x_min: float, x_max: float) -> str:
    x = sp.Symbol("x")
    try:
        f = sp.sympify(expr_str)
        d1 = sp.diff(f, x)
        d2 = sp.diff(d1, x)
        integral = sp.integrate(f, x)

        try:
            roots = [str(r.evalf(4)) for r in sp.solve(f, x)]
        except Exception:
            roots = ["Аналитически не найдены"]

        try:
            crit = [str(c.evalf(4)) for c in sp.solve(d1, x)]
        except Exception:
            crit = ["Аналитически не найдены"]

        f_num = sp.lambdify(x, f, modules=["numpy"])
        xs = np.linspace(x_min, x_max, 500)
        ys = f_num(xs)
        ys_clean = [float(y) if np.isfinite(y) else None for y in ys]

        res = {
            "ok": True,
            "f": str(f),
            "d1": str(d1),
            "d2": str(d2),
            "integral": str(integral),
            "roots": ", ".join(roots) if roots else "Нет",
            "crit": ", ".join(crit) if crit else "Нет",
            "xs": xs.tolist(),
            "ys": ys_clean,
        }
    except Exception as e:
        res = {"ok": False, "error": str(e)}

    return json.dumps(res)