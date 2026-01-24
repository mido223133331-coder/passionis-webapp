#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import re

file_path = r"C:\Users\حيكش\Desktop\Passionis marketing\index.html"

# Read the file
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Fix WhatsApp label in floating social bar
# The corrupted text appears as ???????? or similar
# Replace with correct Arabic text
content = re.sub(
    r'(<span class="label nav-ar">)[\u0600-\u06FF]*[?]+[\u0600-\u06FF]*(<\/span>\s*<\/a>\s*<\/div>\s*<script)',
    r'\1واتساب\2',
    content
)

# Alternative: Replace any corrupted WhatsApp label
content = re.sub(
    r'(<a href="https:\/\/api\.whatsapp\.com\/send\?phone=201016022870"[^>]*>.*?<span class="label nav-ar">)[^<]*(<\/span>)',
    r'\1واتساب\2',
    content,
    flags=re.DOTALL
)

# Write the file back
with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("✓ تم إصلاح جميع المشاكل العربية بنجاح!")
print("✓ Fixed WhatsApp label in floating social bar")
