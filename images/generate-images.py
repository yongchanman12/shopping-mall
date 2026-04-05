#!/usr/bin/env python3
"""
샘플 이미지 생성 스크립트
PIL/Pillow가 설치되어 있지 않아도 작동하는 간단한 이미지 생성기
"""

import os

def create_placeholder_image(filepath, width, height, color1, color2, text):
    """
    그라디언트 배경과 텍스트가 있는 플래스홀더 이미지 생성
    SVG 형식으로 생성
    """
    svg_content = f'''<?xml version="1.0" encoding="UTF-8"?>
<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:{color1};stop-opacity:1" />
      <stop offset="100%" style="stop-color:{color2};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad)"/>
  <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" 
        font-family="Arial, sans-serif" font-size="{int(width*0.08)}" fill="#999999">
    {text}
  </text>
</svg>'''
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(svg_content)
    print(f"생성됨: {filepath}")

# 카테고리 이미지 생성 (300x400)
category_images = [
    ("dress.svg", "#F5E6E0", "#E8D5D0", "드레스"),
    ("blouse.svg", "#E8F0E8", "#D5E0D5", "블라우스"),
    ("outer.svg", "#E0E8F0", "#D0D8E0", "아우터"),
    ("skirt.svg", "#F0E8E0", "#E0D8D0", "스커트"),
    ("shoes.svg", "#E8E0F0", "#D8D0E0", "슈즈"),
    ("bag.svg", "#F0EDE5", "#E0D8C8", "백"),
]

category_dir = "category"
for filename, color1, color2, text in category_images:
    create_placeholder_image(
        os.path.join(category_dir, filename),
        300, 400, color1, color2, text
    )

# 상품 이미지 생성 (600x800)
product_images = [
    # dress-001
    ("dress-001-1.svg", "#F5E6E0", "#E8D5D0", "실크 드레스 1"),
    ("dress-001-2.svg", "#F0DEDE", "#E0D0D0", "실크 드레스 2"),
    ("dress-001-3.svg", "#EBD6D6", "#D8CACA", "실크 드레스 3"),
    # skirt-001
    ("skirt-001-1.svg", "#E0E0E8", "#D0D0D8", "플리츠 스커트 1"),
    ("skirt-001-2.svg", "#D8D8E0", "#C8C8D0", "플리츠 스커트 2"),
    # knit-001
    ("knit-001-1.svg", "#F5E6E0", "#E8D5D0", "캐시미어 니트 1"),
    ("knit-001-2.svg", "#F0DEDE", "#E0D0D0", "캐시미어 니트 2"),
    ("knit-001-3.svg", "#EBD6D6", "#D8CACA", "캐시미어 니트 3"),
    # bag-001
    ("bag-001-1.svg", "#F0EDE5", "#E0D8C8", "레더 백 1"),
    ("bag-001-2.svg", "#E8E4D8", "#D8D0C0", "레더 백 2"),
    # blouse-001
    ("blouse-001-1.svg", "#E8F0E8", "#D5E0D5", "레이스 블라우스 1"),
    ("blouse-001-2.svg", "#E0E8E0", "#D0D8D0", "레이스 블라우스 2"),
    # outer-001
    ("outer-001-1.svg", "#E0E8F0", "#D0D8E0", "울 코트 1"),
    ("outer-001-2.svg", "#D8E0E8", "#C8D0D8", "울 코트 2"),
    ("outer-001-3.svg", "#D0D8E0", "#C0C8D0", "울 코트 3"),
    # shoes-001
    ("shoes-001-1.svg", "#E8E0F0", "#D8D0E0", "레더 로퍼 1"),
    ("shoes-001-2.svg", "#E0D8E8", "#D0C8D8", "레더 로퍼 2"),
    # dress-002
    ("dress-002-1.svg", "#F5E0E8", "#E8D0D8", "플라워 드레스 1"),
    ("dress-002-2.svg", "#F0D8E0", "#E0C8D0", "플라워 드레스 2"),
]

products_dir = "products"
for filename, color1, color2, text in product_images:
    create_placeholder_image(
        os.path.join(products_dir, filename),
        600, 800, color1, color2, text
    )

# 메인 히어로 이미지 생성 (1200x600)
create_placeholder_image(
    "hero-main.svg",
    1200, 600, "#F5EFE6", "#E8E0D8", "2024 Spring Collection"
)

print("\n모든 샘플 이미지가 생성되었습니다!")
print("이미지 형식: SVG (벡터, 모든 브라우저에서 지원)")