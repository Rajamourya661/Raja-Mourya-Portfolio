import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

PDF_PATH = os.path.abspath("portfolio/public/assets/Raja_Mourya_Sample_VAPT_Report.pdf")

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_number(num_pages)
            super().showPage()
        super().save()

    def draw_page_number(self, page_count):
        if self._pageNumber > 1:
            self.saveState()
            self.setFont("Helvetica", 8)
            self.setFillColor(colors.HexColor("#64748b"))
            # Header
            self.drawString(54, 755, "SAMPLE AUDIT DELIVERABLE // SIMULATED ENVIRONMENT (TRYHACKME BASTION)")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(54, 747, 558, 747)
            # Footer
            self.line(54, 45, 558, 45)
            self.drawString(54, 32, "Prepared by Raja Babulal Mourya · Lead Cybersecurity Consultant (@blackbox273)")
            page_text = f"Page {self._pageNumber} of {page_count}"
            self.drawRightString(558, 32, page_text)
            self.restoreState()

def build_pdf():
    os.makedirs(os.path.dirname(PDF_PATH), exist_ok=True)
    doc = SimpleDocTemplate(
        PDF_PATH,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54,
    )

    styles = getSampleStyleSheet()

    # Custom styles
    title_style = ParagraphStyle(
        'CoverTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=30,
        textColor=colors.HexColor('#0f172a'),
    )
    subtitle_style = ParagraphStyle(
        'CoverSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=12,
        leading=17,
        textColor=colors.HexColor('#0284c7'),
    )
    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=15,
        leading=19,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=8,
    )
    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#0369a1'),
        spaceBefore=8,
        spaceAfter=4,
    )
    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=colors.HexColor('#334155'),
        spaceAfter=6,
    )
    code_style = ParagraphStyle(
        'Code_Custom',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor('#0f172a'),
        backColor=colors.HexColor('#f1f5f9'),
        borderPadding=6,
        spaceAfter=6,
    )
    badge_crit = ParagraphStyle(
        'BadgeCrit',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        textColor=colors.HexColor('#dc2626'),
    )
    badge_med = ParagraphStyle(
        'BadgeMed',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        textColor=colors.HexColor('#d97706'),
    )

    story = []

    # ═══════════════════════════════════════════════════════════════════
    # COVER PAGE
    # ═══════════════════════════════════════════════════════════════════
    story.append(Spacer(1, 35))
    tlp_table = Table([[
        Paragraph("<font color='#0284c7'><b>DOCUMENT CLASSIFICATION:</b></font> SAMPLE VAPT DELIVERABLE // SIMULATED STAGING ENVIRONMENT", body_style)
    ]], colWidths=[504])
    tlp_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#f0f9ff')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#bae6fd')),
        ('PADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(tlp_table)
    story.append(Spacer(1, 45))

    story.append(Paragraph("WEB APPLICATION PENETRATION TESTING AUDIT REPORT", title_style))
    story.append(Spacer(1, 10))
    story.append(Paragraph("Security Assessment & Vulnerability Analysis: Bastion Architecture (Simulated Staging Target)", subtitle_style))
    story.append(Spacer(1, 18))
    story.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor("#0284c7"), spaceAfter=25))

    meta_data = [
        [Paragraph("<b>Target System:</b>", body_style), Paragraph("Bastion Hosting Architecture (Simulated Staging Lab — TryHackMe)", body_style)],
        [Paragraph("<b>Assessment Type:</b>", body_style), Paragraph("Web Application Penetration Testing (OWASP Top 10 / WSTG)", body_style)],
        [Paragraph("<b>Lead Security Consultant:</b>", body_style), Paragraph("Raja Babulal Mourya (THM: @blackbox273 · Top 1% Global)", body_style)],
        [Paragraph("<b>Testing Toolchain:</b>", body_style), Paragraph("Burp Suite Professional (Repeater, Proxy), cURL, Kali Linux", body_style)],
        [Paragraph("<b>Assessment Date:</b>", body_style), Paragraph("February 2026", body_style)],
        [Paragraph("<b>Status:</b>", body_style), Paragraph("v1.0 (Sample Deliverable for Technical Portfolio Review)", body_style)],
    ]
    meta_table = Table(meta_data, colWidths=[160, 344])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#f8fafc')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#e2e8f0')),
        ('PADDING', (0,0), (-1,-1), 7),
    ]))
    story.append(meta_table)

    story.append(Spacer(1, 50))
    disclaimer_text = (
        "<b>ETHICAL & PROFESSIONAL DISCLOSURE:</b> This report is an authorized sample deliverable conducted on a simulated "
        "enterprise staging architecture (TryHackMe 'Bastion' lab) by Raja Babulal Mourya. In accordance with strict cybersecurity ethics "
        "and Non-Disclosure Agreements (NDAs), real commercial client vulnerabilities are never disclosed publicly. This document serves "
        "as an authentic demonstration of technical penetration testing methodology, manual exploitation (Union SQLi), CVSS 3.1 scoring, "
        "and executive reporting standards."
    )
    story.append(Paragraph(disclaimer_text, ParagraphStyle('Disc', parent=body_style, fontSize=7.5, leading=11, textColor=colors.HexColor('#64748b'))))

    story.append(PageBreak())

    # ═══════════════════════════════════════════════════════════════════
    # PAGE 2: EXECUTIVE SUMMARY & RISK RATING
    # ═══════════════════════════════════════════════════════════════════
    story.append(Paragraph("1. Executive Summary", h1_style))
    story.append(Paragraph(
        "During the authorized security assessment conducted against the simulated Bastion Hosting staging infrastructure "
        "(TryHackMe architecture), multiple significant vulnerabilities were identified and validated through manual exploitation. "
        "Most critically, a high-impact <b>Union-Based SQL Injection (SQLi)</b> vulnerability was discovered on the "
        "numeric user endpoint, enabling unauthenticated access to the backend database and exfiltration of sensitive "
        "executive personnel records.", body_style
    ))
    story.append(Paragraph(
        "Additionally, an access control bypass via custom HTTP header tampering and verbose server error handling "
        "were confirmed. This assessment followed the OWASP Web Security Testing Guide (WSTG v4.2) methodology. "
        "All reported findings were manually verified using Burp Suite Repeater to eliminate false positives.", body_style
    ))
    story.append(Spacer(1, 10))

    story.append(Paragraph("Vulnerability Severity Breakdown", h2_style))
    matrix_data = [
        [Paragraph("<b>Vulnerability Title</b>", body_style), Paragraph("<b>Severity</b>", body_style), Paragraph("<b>CVSS 3.1</b>", body_style), Paragraph("<b>Status</b>", body_style)],
        [Paragraph("Union-Based SQL Injection & Data Exfiltration", body_style), Paragraph("CRITICAL", badge_crit), Paragraph("9.8 (Critical)", body_style), Paragraph("PoC Confirmed", body_style)],
        [Paragraph("Insecure Header-Based Access Control Bypass", body_style), Paragraph("MEDIUM", badge_med), Paragraph("6.5 (Medium)", body_style), Paragraph("PoC Confirmed", body_style)],
        [Paragraph("Verbose 500 Error & Query Information Disclosure", body_style), Paragraph("MEDIUM", badge_med), Paragraph("5.3 (Medium)", body_style), Paragraph("PoC Confirmed", body_style)],
    ]
    matrix_table = Table(matrix_data, colWidths=[230, 80, 94, 100])
    matrix_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0f172a')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#f8fafc')]),
        ('PADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(matrix_table)
    story.append(Spacer(1, 15))

    story.append(Paragraph("2. Scope & Engagement Methodology", h1_style))
    story.append(Paragraph(
        "The assessment was conducted using a Grey-Box approach utilizing industry standard security testing suites "
        "(Burp Suite Professional, Kali Linux). Testing focused on parameter manipulation, authentication boundaries, "
        "session authorization, input validation, and database abstraction layers.", body_style
    ))

    methodology_steps = [
        [Paragraph("<b>Phase</b>", body_style), Paragraph("<b>Activities Conducted</b>", body_style)],
        [Paragraph("<b>1. Reconnaissance</b>", body_style), Paragraph("Target surface mapping, routing behavior discovery, HTTP method analysis.", body_style)],
        [Paragraph("<b>2. Fuzzing & Boundary Testing</b>", body_style), Paragraph("Injecting boundary inputs (-1, single quotes, extreme values) to evaluate response behavior.", body_style)],
        [Paragraph("<b>3. Manual Exploitation</b>", body_style), Paragraph("Constructing custom SQL UNION payloads, header manipulation via Burp Repeater.", body_style)],
        [Paragraph("<b>4. Impact Demonstration & PoC</b>", body_style), Paragraph("Verifying data access boundary violations without destructive modifications.", body_style)],
    ]
    meth_table = Table(methodology_steps, colWidths=[150, 354])
    meth_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#1e293b')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#e2e8f0')),
        ('PADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(meth_table)

    story.append(PageBreak())

    # ═══════════════════════════════════════════════════════════════════
    # PAGE 3: FINDINGS 1 & 2
    # ═══════════════════════════════════════════════════════════════════
    story.append(Paragraph("3. Detailed Vulnerability Findings", h1_style))
    story.append(Spacer(1, 4))

    # Finding 1
    story.append(Paragraph("Finding 01: Insecure Header-Based Authorization Bypass", h2_style))
    f1_meta = [
        [Paragraph("<b>Vulnerability ID:</b>", body_style), Paragraph("VAPT-BAC-01", body_style), Paragraph("<b>Severity:</b>", body_style), Paragraph("MEDIUM (CVSS: 6.5)", badge_med)],
        [Paragraph("<b>Affected Endpoint:</b>", body_style), Paragraph("GET / (Root Application)", body_style), Paragraph("<b>CWE:</b>", body_style), Paragraph("CWE-287 (Improper Authentication)", body_style)],
    ]
    f1_table = Table(f1_meta, colWidths=[110, 160, 80, 154])
    f1_table.setStyle(TableStyle([('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#e2e8f0')), ('PADDING', (0,0), (-1,-1), 4)]))
    story.append(f1_table)
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>Description:</b> The application inspects incoming HTTP request headers for access control decisions without cryptographic verification or server-side session binding.", body_style))
    story.append(Paragraph("<b>Exploitation Walkthrough:</b> In Burp Suite Proxy, an unauthenticated request to the root URL was intercepted. Using Burp Inspector / Repeater, a custom header was appended:", body_style))
    story.append(Paragraph("FlagAuthorised: True", code_style))
    story.append(Paragraph("Upon transmission through Repeater, the server recognized the client-supplied header as an authorized administrative flag and granted privileged responses.", body_style))
    story.append(Paragraph("<b>Remediation:</b> Cease trust in client-controllable request headers for authorization. Enforce cryptographically signed JWTs or server-side session stores.", body_style))
    story.append(Spacer(1, 10))

    # Finding 2
    story.append(Paragraph("Finding 02: Verbose 500 Error & SQL Query Disclosure", h2_style))
    f2_meta = [
        [Paragraph("<b>Vulnerability ID:</b>", body_style), Paragraph("VAPT-INF-02", body_style), Paragraph("<b>Severity:</b>", body_style), Paragraph("MEDIUM (CVSS: 5.3)", badge_med)],
        [Paragraph("<b>Affected Endpoint:</b>", body_style), Paragraph("GET /products/[id], GET /about/[id]", body_style), Paragraph("<b>CWE:</b>", body_style), Paragraph("CWE-209 (Error Message Sensitive Info Disclosure)", body_style)],
    ]
    f2_table = Table(f2_meta, colWidths=[110, 160, 80, 154])
    f2_table.setStyle(TableStyle([('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#e2e8f0')), ('PADDING', (0,0), (-1,-1), 4)]))
    story.append(f2_table)
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>Description:</b> Inputting non-standard boundary values into numerical endpoints causes unhandled exceptions that disclose backend SQL statements directly in the HTTP response.", body_style))
    story.append(Paragraph("<b>Exploitation Walkthrough:</b> Sending an extreme value (-1) to <code>/products/-1</code> triggered a 500 Internal Server Error. Similarly, adding a single quote (<code>'</code>) to <code>/about/2'</code> revealed internal database syntax errors:", body_style))
    story.append(Paragraph('Invalid statement: "SELECT * FROM people WHERE id = 2\'"', code_style))
    story.append(Paragraph("<b>Remediation:</b> Implement standard try-catch blocks and enforce a production custom error page returning generic HTTP 500 responses with zero stack trace disclosure.", body_style))

    story.append(PageBreak())

    # ═══════════════════════════════════════════════════════════════════
    # PAGE 4: CRITICAL SQL INJECTION (MAIN HIGHLIGHT)
    # ═══════════════════════════════════════════════════════════════════
    story.append(Paragraph("Finding 03 (CRITICAL): Union-Based SQL Injection & Data Exfiltration", h1_style))
    f3_meta = [
        [Paragraph("<b>Vulnerability ID:</b>", body_style), Paragraph("VAPT-SQLI-03", body_style), Paragraph("<b>Severity:</b>", body_style), Paragraph("CRITICAL (CVSS: 9.8)", badge_crit)],
        [Paragraph("<b>Affected Endpoint:</b>", body_style), Paragraph("GET /about/[id]", body_style), Paragraph("<b>CVSS Vector:</b>", body_style), Paragraph("CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H", body_style)],
        [Paragraph("<b>CWE Identifier:</b>", body_style), Paragraph("CWE-89 (SQL Injection)", body_style), Paragraph("<b>OWASP Category:</b>", body_style), Paragraph("A03:2021 - Injection", body_style)],
    ]
    f3_table = Table(f3_meta, colWidths=[110, 160, 90, 144])
    f3_table.setStyle(TableStyle([('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#e2e8f0')), ('PADDING', (0,0), (-1,-1), 4)]))
    story.append(f3_table)
    story.append(Spacer(1, 8))

    story.append(Paragraph("<b>Vulnerability Overview:</b>", h2_style))
    story.append(Paragraph(
        "The <code>/about/[id]</code> route concatenates user-supplied input directly into dynamic database queries without "
        "parameterization. An attacker can break out of the intended query syntax and append arbitrary <code>UNION ALL SELECT</code> "
        "statements to inspect the entire database schema and extract sensitive table contents.", body_style
    ))

    story.append(Paragraph("<b>Technical Proof-of-Concept & Exploitation Steps:</b>", h2_style))
    story.append(Paragraph("<b>Step 1 — Column Number & Null Padding Discovery:</b> By incrementing null values, the query was determined to reflect into 5 active columns.", body_style))
    story.append(Paragraph("<b>Step 2 — Schema Table & Column Enumeration:</b> Querying <code>information_schema.columns</code> to discover table structures:", body_style))
    story.append(Paragraph(
        'Payload: /about/0 UNION ALL SELECT column_name,null,null,null,null FROM information_schema.columns WHERE table_name="people"', code_style
    ))
    story.append(Paragraph("<b>Step 3 — Bulk Column Discovery via group_concat():</b> Aggregating all available columns inside the target table:", body_style))
    story.append(Paragraph(
        'Payload: /about/0 UNION ALL SELECT group_concat(column_name),null,null,null,null FROM information_schema.columns WHERE table_name="people"', code_style
    ))
    story.append(Paragraph("<b>Extracted Columns:</b> <code>id, firstName, lastName, pfpLink, role, shortRole, bio, notes</code>", body_style))
    story.append(Paragraph("<b>Step 4 — Sensitive Data Exfiltration (CEO Confidential Notes):</b>", body_style))
    story.append(Paragraph(
        'Payload: /about/0 UNION ALL SELECT notes,null,null,null,null FROM people WHERE id=1', code_style
    ))
    story.append(Paragraph("<b>Extracted Result:</b> Flag value extracted successfully from CEO notes field via Burp Suite Repeater.", body_style))

    story.append(PageBreak())

    # ═══════════════════════════════════════════════════════════════════
    # PAGE 5: REMEDIATION & VERIFICATION
    # ═══════════════════════════════════════════════════════════════════
    story.append(Paragraph("4. Developer Remediation & Secure Code Blueprint", h1_style))
    story.append(Paragraph(
        "To eliminate this critical injection vulnerability permanently, the backend application must transition completely "
        "from dynamic query concatenation to <b>Parameterized Prepared Statements</b>.", body_style
    ))
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>Vulnerable Code Pattern (Anti-Pattern):</b>", body_style))
    bad_code = (
        "// VULNERABLE: Direct string interpolation allows arbitrary SQL execution<br/>"
        "app.get('/about/:id', async (req, res) => {<br/>"
        "  const query = `SELECT * FROM people WHERE id = ${req.params.id}`;<br/>"
        "  const result = await db.query(query);<br/>"
        "  res.render('profile', { data: result });<br/>"
        "});"
    )
    story.append(Paragraph(bad_code, code_style))
    story.append(Spacer(1, 8))

    story.append(Paragraph("<b>Remediated Secure Code Pattern (Best Practice):</b>", body_style))
    good_code = (
        "// SECURE: Parameterized prepared statements treat input strictly as literal values<br/>"
        "app.get('/about/:id', async (req, res) => {<br/>"
        "  const id = parseInt(req.params.id, 10);<br/>"
        "  if (isNaN(id)) return res.status(400).send('Invalid Identifier');<br/>"
        "  const query = 'SELECT id, name, title, bio FROM people WHERE id = $1';<br/>"
        "  const result = await db.query(query, [id]);<br/>"
        "  res.render('profile', { data: result });<br/>"
        "});"
    )
    story.append(Paragraph(good_code, code_style))
    story.append(Spacer(1, 14))

    story.append(Paragraph("5. Re-Test & Verification Protocol", h1_style))
    story.append(Paragraph(
        "1. Re-run manual injection strings through Burp Suite Repeater to verify database returns parameterized results without syntax alterations.<br/>"
        "2. Ensure web application firewall (WAF) rules block raw SQL keywords as secondary defense-in-depth.<br/>"
        "3. Configure database service accounts with Least Privilege Principle (read-only for public queries).", body_style
    ))
    story.append(Spacer(1, 20))

    # Consultant Signature Block
    sig_data = [
        [Paragraph("<b>Lead Security Assessor:</b>", body_style), Paragraph("Raja Babulal Mourya", body_style)],
        [Paragraph("<b>Specialization:</b>", body_style), Paragraph("Cybersecurity & DFIR Consultant (Vadodara / Thane Cyber Cell Alum)", body_style)],
        [Paragraph("<b>TryHackMe:</b>", body_style), Paragraph("@blackbox273 (Top 1% Global, 90 Capability Score)", body_style)],
        [Paragraph("<b>Direct Contact:</b>", body_style), Paragraph("rajamourya915@gmail.com", body_style)],
    ]
    sig_table = Table(sig_data, colWidths=[150, 354])
    sig_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#f8fafc')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#0284c7')),
        ('PADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(sig_table)

    doc.build(story, canvasmaker=NumberedCanvas)
    print("PDF build successful:", PDF_PATH)

if __name__ == "__main__":
    build_pdf()
