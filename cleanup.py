import os
import glob

def replace_in_file(filepath, replacements):
    with open(filepath, 'r', encoding='utf-8') as file:
        content = file.read()
    
    new_content = content
    for old, new in replacements:
        new_content = new_content.replace(old, new)
        
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as file:
            file.write(new_content)
        print(f"Updated: {filepath}")

# The moves happened, but we need to verify.
moves = [
    ("src/components/sections/HeroSection.tsx", "src/components/hero/HeroSection.tsx"),
    ("src/components/sections/TechMarquee.tsx", "src/components/common/TechMarquee.tsx"),
    ("src/components/sections/AboutSection.tsx", "src/components/about/AboutSection.tsx"),
    ("src/components/sections/ProjectsSection.tsx", "src/components/projects/ProjectsSection.tsx"),
    ("src/components/sections/CredibilitySection.tsx", "src/components/journey/CredibilitySection.tsx"),
    ("src/components/core/Badge.tsx", "src/components/ui/Badge.tsx"),
    ("src/components/core/Button.tsx", "src/components/ui/Button.tsx"),
    ("src/components/core/Container.tsx", "src/components/ui/Container.tsx"),
    ("src/components/core/ErrorBoundary.tsx", "src/components/common/ErrorBoundary.tsx"),
    ("src/components/core/TimelineItem.tsx", "src/components/journey/TimelineItem.tsx")
]

for old, new in moves:
    if os.path.exists(old):
        os.makedirs(os.path.dirname(new), exist_ok=True)
        os.rename(old, new)
        print(f"Moved {old} to {new}")

# Remove empty dirs
for d in ["src/components/sections", "src/components/core", "src/components/footer"]:
    if os.path.exists(d) and not os.listdir(d):
        os.rmdir(d)

replacements = [
    ('components/sections/HeroSection', 'components/hero/HeroSection'),
    ('components/sections/TechMarquee', 'components/common/TechMarquee'),
    ('components/sections/AboutSection', 'components/about/AboutSection'),
    ('components/sections/ProjectsSection', 'components/projects/ProjectsSection'),
    ('components/sections/CredibilitySection', 'components/journey/CredibilitySection'),
    ('components/footer/Footer', ''),
    ('../core/Badge', '../ui/Badge'),
    ('../core/Button', '../ui/Button'),
    ('../core/Container', '../ui/Container'),
    ('../core/ErrorBoundary', '../common/ErrorBoundary'),
    ('../core/TimelineItem', '../journey/TimelineItem'),
    ('./components/core', './components/ui'),
    ('./components/sections', './components')
]

for filepath in glob.glob('src/**/*.tsx', recursive=True) + glob.glob('src/**/*.ts', recursive=True):
    replace_in_file(filepath, replacements)
