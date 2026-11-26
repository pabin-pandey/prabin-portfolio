"""Builds the one-page résumé PDF from content/resume.json.

Usage:  python3 scripts/build_resume.py
Writes: public/resume/Prabin_Pandey_Resume.pdf (canonical)
        public/resume/Prabin_Pandey_Resume_2026.pdf (legacy URL, same file)

Uses ReportLab's built-in Times family so the PDF is small, prints cleanly and
parses reliably in applicant tracking systems.
"""
import json
import shutil
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (KeepTogether, ListFlowable, ListItem, Paragraph,
                                SimpleDocTemplate, Spacer, Table, TableStyle)
from reportlab.platypus.flowables import HRFlowable

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / "content/resume.json").read_text())
out_dir = ROOT / "public/resume"
out_dir.mkdir(parents=True, exist_ok=True)
OUT = out_dir / "Prabin_Pandey_Resume.pdf"
LEGACY = out_dir / "Prabin_Pandey_Resume_2026.pdf"

INK = HexColor("#111827")
MUTED = HexColor("#374151")
BASE = 10

name_style = ParagraphStyle("name", fontName="Times-Bold", fontSize=20, leading=23, alignment=TA_CENTER, textColor=INK)
contact_style = ParagraphStyle("contact", fontName="Times-Roman", fontSize=9.6, leading=12, alignment=TA_CENTER, textColor=MUTED)
section_style = ParagraphStyle("section", fontName="Times-Bold", fontSize=10.6, leading=12, textColor=INK, spaceBefore=6, spaceAfter=1)
left_bold = ParagraphStyle("lb", fontName="Times-Bold", fontSize=BASE, leading=11.9, textColor=INK)
right_reg = ParagraphStyle("rr", fontName="Times-Roman", fontSize=BASE, leading=11.9, alignment=2, textColor=INK)
left_ital = ParagraphStyle("li", fontName="Times-Italic", fontSize=BASE, leading=11.9, textColor=INK)
right_ital = ParagraphStyle("ri", fontName="Times-Italic", fontSize=BASE, leading=11.9, alignment=2, textColor=INK)
bullet_style = ParagraphStyle("b", fontName="Times-Roman", fontSize=BASE, leading=11.9, textColor=INK)
skill_style = ParagraphStyle("s", fontName="Times-Roman", fontSize=BASE, leading=12, textColor=INK)

W = LETTER[0] - 1.1 * inch


def esc(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def row(left, right, ls, rs):
    t = Table([[Paragraph(left, ls), Paragraph(right, rs)]], colWidths=[W * 0.72, W * 0.28])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                           ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    return t


def bullets(items):
    return ListFlowable([ListItem(Paragraph(esc(b), bullet_style), leftIndent=11, value="•") for b in items],
                        bulletType="bullet", start="•", leftIndent=11, bulletFontSize=8, bulletOffsetY=-1,
                        spaceBefore=1)


def section(title):
    return [Paragraph(title.upper(), section_style),
            HRFlowable(width="100%", thickness=0.7, color=INK, spaceBefore=1, spaceAfter=3)]


story = []
c = data["contact"]
story.append(Paragraph(esc(data["name"]).upper(), name_style))
story.append(Spacer(1, 2))
contact = " | ".join([c["location"], c["phone"],
                      f'<link href="mailto:{c["email"]}">{c["email"]}</link>',
                      f'<link href="https://www.{c["linkedin"]}">{c["linkedin"]}</link>',
                      f'<link href="https://{c["website"]}">{c["website"]}</link>'])
story.append(Paragraph(contact, contact_style))

story += section("Education")
for e in data["education"]:
    block = [row(esc(e["institution"]), esc(e["location"]), left_bold, right_reg),
             row(f'{esc(e["degree"])} | {esc(e["gpa"])}', esc(e["date"]), left_ital, right_ital),
             bullets(e["bullets"]), Spacer(1, 3)]
    story.append(KeepTogether(block))

story += section("Professional Experience")
for x in data["experience"]:
    block = [row(esc(x["organization"]), esc(x["location"]), left_bold, right_reg),
             row(esc(x["title"]), esc(x["date"]), left_ital, right_ital),
             bullets(x["bullets"]), Spacer(1, 3)]
    story.append(KeepTogether(block))

story += section("Selected Projects")
for p in data["projects"]:
    story.append(KeepTogether([row(esc(p["name"]), esc(p["date"]), left_bold, right_ital), bullets(p["bullets"]), Spacer(1, 2)]))

story += section("Skills")
for s in data["skills"]:
    story.append(Paragraph(f'<b>{esc(s["label"])}:</b> {esc(s["value"])}', skill_style))

doc = SimpleDocTemplate(str(OUT), pagesize=LETTER, leftMargin=0.55 * inch, rightMargin=0.55 * inch,
                        topMargin=0.4 * inch, bottomMargin=0.35 * inch,
                        title="Prabin Pandey — Résumé", author="Prabin Pandey",
                        subject="Résumé — financial analysis, investment research, finance automation",
                        keywords="Prabin Pandey, financial analysis, Temple University, CFA Level I, Python, SQL, VBA",
                        creator="prabinpandey.com")
doc.build(story)
shutil.copyfile(OUT, LEGACY)

from pypdf import PdfReader  # noqa: E402
pages = len(PdfReader(str(OUT)).pages)
print(f"Wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB, {pages} page{'s' if pages != 1 else ''})")
if pages != 1:
    raise SystemExit("Résumé must fit on one page — tighten content in content/resume.json")
