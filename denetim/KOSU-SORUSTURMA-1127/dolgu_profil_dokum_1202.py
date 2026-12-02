# -*- coding: utf-8 -*-
"""Iki profil dosyasinda secili fonksiyonlarin cagirdiklari (callees) ve cagiranlari (callers)."""
import io
import pstats
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
IS = r"C:\atlas-mac-tasima-is"
for ad in ("eski", "yeni"):
    s = io.StringIO()
    st = pstats.Stats(IS + r"\profil_%s.prof" % ad, stream=s)
    st.strip_dirs()
    st.sort_stats("cumulative")
    for f in ("_devlet_hesap", "_delik_talebi", r"\(kes\)", "_paylas_hucre", r"\(_paylas\)", "_cins"):
        st.print_callees(f)
    for f in ("union_all", r"set_operations.py:\d+\(intersection\)", r"set_operations.py:\d+\(difference\)",
              r"\(kes\)", "_delik_talebi"):
        st.print_callers(f)
    print("=" * 30, ad)
    for satir in s.getvalue().splitlines():
        if satir.strip() and "Ordered by" not in satir and "List reduced" not in satir:
            print(satir[:170])
