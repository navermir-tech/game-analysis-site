"""메이플 × 해리 포터 콜라보 기획서의 썸네일·배너 SVG를 생성합니다.
사용: python3 tools/figures_maple_hp.py public/images
figures.py 의 SVG 도우미(색·글꼴·도형)를 그대로 쓰고, 캐릭터나 로고 없이 단순한 도형만 그립니다.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
_src = open(os.path.join(HERE, "figures.py"), encoding="utf-8").read()
exec(_src.split("# ---------------------------------------------------------------- 1.")[0])  # SVG, thumb_frame, 색 상수


def hero_frame(s):
    s.add(f'<rect width="{s.w}" height="{s.h}" fill="url(#hg)"/>')
    s.parts.insert(2, '<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#231f20"/><stop offset="1" stop-color="#15181a"/></linearGradient></defs>')
    for gx in range(0, s.w, 48):
        for gy in range(0, s.h, 48):
            s.add(f'<circle cx="{gx}" cy="{gy}" r="1.3" fill="{ACC}" opacity="0.08"/>')


def circ(s, x, y, r, fill="none", stroke=LINE, sw=2, op=1):
    s.add(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" opacity="{op}"/>')


def ln(s, x1, y1, x2, y2, c=LINE, sw=2, dash=False):
    d = ' stroke-dasharray="8 8"' if dash else ""
    s.add(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{sw}" stroke-linecap="round"{d}/>')


# 모든 그림은 1360 × 480 안에 그립니다.
def collab(s):
    s.node(0, 180, 230, 110, "오리지널 스토리", "2부 · 퀘스트 70개", stroke=ACC3, size=20, subsize=14)
    rows = [("결투 클럽", "카드 67장", ACC), ("기숙사 대항", "체스 · 곱스톤 · 퀴디치", ACC2), ("수업 8종", "하루 한 과목", VIO), ("디멘터 사냥", "사냥터 이벤트", RED)]
    for i, (t, sub, c) in enumerate(rows):
        y = 10 + i * 120
        s.node(420, y, 330, 90, t, sub, stroke=c, size=20, subsize=14)
        s.path(f"M 230 235 C 330 235 320 {y+45} 414 {y+45}", c, sw=2)
        if i < 3:
            s.path(f"M 750 {y+45} C 860 {y+45} 850 235 954 235", c, sw=2)
    s.node(960, 170, 260, 130, "기숙사 점수", "콘텐츠마다 하루 상한", stroke=ACC, fill=CARD2, size=24, subsize=14)
    for i, c in enumerate(["#c8524f", "#3ecf8e", "#5b87d6", "#e2b85a"]):
        h = [150, 190, 120, 165][i]
        s.box(1270 + i * 26, 330 - h, 18, h, c, "none", 5)
    s.text(1319, 362, "네 기숙사", 14, MUT, "middle")


def duel(s):
    wood = "#8c7a55"
    s.box(0, 400, 1360, 14, wood, "none", 5)
    for x, y, w in [(110, 285, 420), (210, 165, 310), (830, 285, 420), (840, 165, 310)]:
        s.box(x, y, w, 12, wood, "none", 5)
    for x, y1, y2 in [(150, 297, 400), (490, 177, 285), (1210, 297, 400), (870, 177, 285)]:
        ln(s, x, y1, x, y2, wood, 3, True)
    ln(s, 680, 20, 680, 400, DIM, 3, True)
    s.box(280, 340, 34, 60, ACC2, "none", 8)
    s.box(1000, 225, 34, 60, RED, "none", 8)
    s.path("M 330 350 C 520 200 780 190 988 250", ACC, sw=4)
    s.box(720, 340, 74, 60, ACC, "none", 12, opacity=0.85)
    s.text(757, 376, "소환", 18, "#1a1718", "middle", 700)
    cards = [("주문", ACC2), ("소환", ACC), ("동료", ACC3), ("기물", VIO)]
    for i, (t, c) in enumerate(cards):
        x = 392 + i * 150
        s.box(x, 432, 126, 48, CARD, c, 10, 2)
        s.text(x + 63, 463, t, 18, TXT, "middle", 600)


def house(s):
    # 체스
    ox, oy, q = 20, 60, 60
    for r in range(6):
        for c in range(6):
            s.box(ox + c * q, oy + r * q, q, q, "#d9d2c2" if (r + c) % 2 == 0 else "#4a4654", "none", 0)
    for (c, r, col) in [(0, 5, "#f3f4f5"), (3, 4, "#f3f4f5"), (4, 5, "#f3f4f5"), (1, 1, "#231f20"), (3, 1, "#231f20"), (5, 0, "#231f20")]:
        cx, cy = ox + c * q + 30, oy + r * q + 30
        circ(s, cx, cy - 6, 12, col, "#8b8790", 2)
        s.box(cx - 16, cy + 6, 32, 14, col, "#8b8790", 5, 2)
    s.path(f"M {ox+210} {oy+262} L {ox+210} {oy+100}", ACC, sw=4)
    s.text(200, 462, "마법사 체스", 20, TXT, "middle", 700)
    # 곱스톤
    cx, cy = 680, 240
    circ(s, cx, cy, 180, CARD2, ACC2, 3)
    circ(s, cx, cy, 110, "none", LINE, 2)
    circ(s, cx, cy, 45, "none", ACC3, 3)
    for x, y, c in [(-16, 6, ACC), (55, -62, RED), (-84, 60, ACC), (112, 48, RED), (-60, -100, RED), (24, 38, ACC)]:
        circ(s, cx + x, cy + y, 15, c, "#1a1718", 2)
    ln(s, cx - 80, cy + 228 - 60, cx - 24, cy + 30, ACC, 4, True)
    s.text(680, 462, "마법사 곱스톤", 20, TXT, "middle", 700)
    # 퀴디치
    for x, y in [(1030, 150), (1160, 100), (1290, 150)]:
        circ(s, x, y, 48, "none", ACC3, 9)
        ln(s, x, y + 52, x, 420, "#8c7a55", 7)
    circ(s, 1100, 300, 17, "#b5472e", "#1a1718", 2)
    s.path("M 1108 284 C 1118 230 1136 180 1154 122", RED, dashed=True, sw=3)
    circ(s, 1245, 330, 14, "#111", "#6b6e73", 2)
    circ(s, 1050, 255, 6, ACC3, "none", 0)
    s.text(1160, 462, "퀴디치", 20, TXT, "middle", 700)


def classes(s):
    names = ["마법", "변신술", "천문학", "신비한 동물", "마법약", "비행", "점성술", "마법의 역사"]
    days = ["월", "화", "수", "목", "금", "토", "일", "매일"]
    cols = [ACC2, ACC, ACC3, "#d58a4a", VIO, ACC2, VIO, MUT]
    for i, n in enumerate(names):
        x, y = (i % 4) * 344, (i // 4) * 246
        c = cols[i]
        s.box(x, y, 324, 226, CARD, LINE, 18)
        s.text(x + 24, y + 38, days[i], 16, c, weight=700, mono=True)
        s.text(x + 162, y + 200, n, 22, TXT, "middle", 700)
        m, k = x + 162, y + 100
        if i == 0:
            for j in range(4):
                s.box(m - 90 - (j % 2) * 6, k + 30 - j * 20, 62, 16, [ACC, ACC2, ACC3, RED][j], "none", 3)
            for j in range(3):
                circ(s, m + 20 + j * 36, k + 32, 14, "none", c, 3)
        elif i == 1:
            circ(s, m - 56, k, 42, "none", c, 4); circ(s, m + 56, k, 42, "none", c, 4)
            circ(s, m + 78, k - 16, 9, RED, "none", 0)
        elif i == 2:
            for j in range(5):
                px, py = m - 88 + j * 44, k
                pts = " ".join(f"{px + (18 if a % 2 == 0 else 8) * math.sin(a * math.pi / 5):.1f},{py - (18 if a % 2 == 0 else 8) * math.cos(a * math.pi / 5):.1f}" for a in range(10))
                s.add(f'<polygon points="{pts}" fill="{c if j < 4 else "none"}" stroke="{c}" stroke-width="2"/>')
        elif i == 3:
            for j in range(3):
                circ(s, m - 72 + j * 72, k + 6, 28, CARD2, c, 4)
                circ(s, m - 72 + j * 72, k + 6, 14, [ACC, RED, ACC3][j], "none", 0)
        elif i == 4:
            s.add(f'<path d="M {m-62} {k-14} h 124 q 4 70 -62 70 q -66 0 -62 -70 z" fill="{CARD2}" stroke="{c}" stroke-width="4"/>')
            for j in range(3):
                circ(s, m - 28 + j * 28, k - 36 - (j % 2) * 14, 8, "none", c, 3)
        elif i == 5:
            ln(s, m - 90, k + 20, m + 60, k - 20, "#b08a4a", 6)
            for j in range(3):
                ln(s, m - 90, k + 20, m - 122, k + 14 + j * 13, "#b08a4a", 4)
            for j in range(3):
                circ(s, m - 20 + j * 44, k + 36 - j * 12, 9, ACC3, "none", 0)
        elif i == 6:
            circ(s, m, k - 4, 48, CARD2, c, 4)
            s.path(f"M {m-22} {k+6} q 14 -40 26 -8 q 8 22 20 -14", TXT, sw=4, head=False)
            s.box(m - 34, k + 46, 68, 12, "#8c7a55", "none", 5)
        else:
            circ(s, m - 56, k, 34, "none", ACC2, 8)
            ln(s, m + 30, k - 28, m + 86, k + 28, RED, 9); ln(s, m + 86, k - 28, m + 30, k + 28, RED, 9)


def story(s):
    circ(s, 330, 200, 185, CARD2, ACC3, 3); circ(s, 1030, 200, 185, CARD2, ACC, 3)
    s.text(330, 192, "메이플 월드", 28, TXT, "middle", 800); s.text(330, 226, "부서진 봉인", 17, MUT, "middle")
    s.text(1030, 192, "호그와트", 28, TXT, "middle", 800); s.text(1030, 226, "숲에 남은 흉터", 17, MUT, "middle")
    s.path("M 515 214 L 560 188 L 600 222 L 646 180 L 690 216 L 736 184 L 782 214 L 845 194", VIO, sw=6, head=False)
    s.path("M 600 222 L 622 256 M 690 216 L 676 254 M 646 180 L 664 146", VIO, sw=3, head=False)
    s.text(680, 118, "차원의 틈", 20, VIO, "middle", 700)
    ln(s, 100, 442, 1260, 442, LINE, 3)
    for i in range(12):
        x = 100 + i * (1160 / 11)
        c = ACC if i < 6 else ACC3
        circ(s, x, 442, 13, c if i in (0, 5, 6, 11) else CARD, c, 3)
    s.text(100, 478, "스토리 1", 16, ACC, weight=700); s.text(1260, 478, "스토리 2", 16, ACC3, "end", 700)


items = [
    ("collab", collab, "EVENT DESIGN · MAPLESTORY × HARRY POTTER", "해리 포터 콜라보 이벤트 기획", "교환 학생이 되어 수업을 듣고, 겨루고, 틈의 비밀을 쫓는다"),
    ("duel", duel, "SYSTEM DESIGN · PLAYABLE", "결투 클럽", "카드 8장 · 동료 1명 · 기물 1개로 겨루는 2분 결투"),
    ("house", house, "MINIGAME DESIGN · PLAYABLE", "기숙사 대항 미니게임", "체스 · 곱스톤 · 퀴디치 — 수읽기, 힘 조절, 눈치 싸움"),
    ("classes", classes, "MINIGAME DESIGN · 8 PLAYABLE CLASSES", "호그와트 수업 8종", "출석 체크를 하루 한 과목의 게임으로"),
    ("story", story, "NARRATIVE DESIGN · 70 QUESTS", "오리지널 스토리 1 · 2", "벽을 부순 사람이 자기 손으로 벽을 고치는 이야기"),
]
for key, draw, kicker, title, sub in items:
    s = SVG(1600, 900)
    thumb_frame(s, kicker, title, sub)
    s.add('<g transform="translate(120,300)" opacity="0.95">')
    draw(s)
    s.add("</g>")
    s.save(f"thumb-maple-hp-{key}.svg")
    s = SVG(1800, 600)
    hero_frame(s)
    s.add('<g transform="translate(288,40) scale(0.9)" opacity="0.9">')
    draw(s)
    s.add("</g>")
    s.save(f"hero-maple-hp-{key}.svg")
