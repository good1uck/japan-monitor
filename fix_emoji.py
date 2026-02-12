#!/usr/bin/env python3
"""Fix corrupted emoji/Unicode characters in App.ts"""

with open('src/App.ts', 'r', encoding='utf-8') as f:
    text = f.read()

fixes = 0

# 1. 馃椌 (U+9983 U+690C) -> U+1F5FE (Map of Japan)
old = '\u9983\u690C'
c = text.count(old)
text = text.replace(old, '\U0001F5FE')
fixes += c
print(f'馃椌 -> Map of Japan emoji: {c}')

# 2. 鈱楰 (U+9231 U+6970) -> U+2318 + K (Command-K)
old = '\u9231\u6970'
c = text.count(old)
text = text.replace(old, '\u2318K')
fixes += c
print(f'鈱楰 -> Command-K: {c}')

# 3. 脳 (U+8133) -> U+00D7 (multiply sign / close button)
old = '\u8133'
c = text.count(old)
text = text.replace(old, '\u00D7')
fixes += c
print(f'脳 -> multiply sign: {c}')

# 4. 鈿狅笍 (U+923F U+72C5 U+7B0D) -> U+26A0 U+FE0F (warning sign)
old = '\u923F\u72C5\u7B0D'
c = text.count(old)
text = text.replace(old, '\u26A0\uFE0F')
fixes += c
print(f'鈿狅笍 -> warning emoji: {c}')

# 5. 眉 (U+7709) -> U+00FC (u-umlaut for turkiye)
old = '\u7709'
c = text.count(old)
text = text.replace(old, '\u00FC')
fixes += c
print(f'眉 -> u-umlaut: {c}')

print(f'Total fixes: {fixes}')

# Write without BOM, preserve LF line endings
with open('src/App.ts', 'w', encoding='utf-8', newline='') as f:
    f.write(text)
print('Saved.')

# Verify no suspicious CJK chars remain (U+4000 - U+9FFF range)
remaining = 0
for i, ch in enumerate(text):
    cp = ord(ch)
    if 0x4000 < cp < 0xA000:
        line = text[:i].count('\n') + 1
        remaining += 1
        if remaining <= 5:
            ctx = text[max(0,i-10):i+10]
            print(f'  REMAINING: Line {line}: U+{cp:04X} in {repr(ctx)}')
print(f'Remaining suspicious chars: {remaining}')
