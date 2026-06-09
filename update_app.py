import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Add Testimonials import
if 'import Testimonials' not in content:
    content = content.replace(
        'import { useEffect, useMemo, useState } from "react";',
        'import { useEffect, useMemo, useState } from "react";\nimport Testimonials from "./components/Testimonials";'
    )

# Add testimonials to NAV_ITEMS
content = content.replace(
    '  { id: "services", label: "Services" },\n  { id: "gallery", label: "Gallery" },',
    '  { id: "services", label: "Services" },\n  { id: "testimonials", label: "Testimonials" },\n  { id: "gallery", label: "Gallery" },'
)

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)

print('Updated App.jsx')
