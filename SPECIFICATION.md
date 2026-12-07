# FOE 3263 Grant Generator

## Established requirements
- Free browser application usable on iPhone and Windows.
- Four primary inputs: charity/department, grant type (State Funded or Turn-Around), submitting organization (Aerie, Auxiliary or Joint), amount.
- Automatically select the official H.O.M.E. grant form for H.O.M.E. Fund charities (local grants); use the standard official fillable FOE grant form for other funds. Maintain separate verified field mappings for the two templates. Never populate fields below the Presentation Date line.
- Store verified charity information including FEIN and exact IRS determination letter payee name. Do not guess missing values.
- Generate consistent PDF output using fixed field mappings, not AI interpretation.
- Eventually file generated PDFs automatically in existing OneDrive annual State or Local Aerie/Auxiliary charity folders. Preserve established naming and folder structure. Do not overwrite existing files silently.
- Totals are secondary. Do not introduce approval, payment or check tracking, additional dashboards, or new management workflows.
- Do not change established behavior without James's approval.

## Implementation status
Repository established. PDF field mapping, verified directory, browser implementation, testing, hosting and OneDrive integration remain to be completed or verified. No production deployment yet.
