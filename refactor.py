import os
import glob

def rename_and_update(old_dir, new_dir):
    # Ensure new directory exists
    os.makedirs(new_dir, exist_ok=True)
    
    # Move files
    if os.path.exists(old_dir):
        for filename in os.listdir(old_dir):
            old_path = os.path.join(old_dir, filename)
            new_path = os.path.join(new_dir, filename)
            if os.path.isfile(old_path):
                os.rename(old_path, new_path)
                print(f"Moved {old_path} to {new_path}")
        
        # Remove empty old directory
        try:
            os.rmdir(old_dir)
            print(f"Removed empty directory {old_dir}")
        except OSError:
            pass

def update_imports(file_pattern, old_import, new_import):
    for filepath in glob.glob(file_pattern, recursive=True):
        if not os.path.isfile(filepath): continue
        with open(filepath, 'r', encoding='utf-8') as file:
            content = file.read()
        
        new_content = content.replace(old_import, new_import)
        
        if new_content != content:
            with open(filepath, 'w', encoding='utf-8') as file:
                file.write(new_content)
            print(f"Updated imports in: {filepath}")

# 1. Move ui -> common
rename_and_update('src/components/ui', 'src/components/common')

# 2. Update imports in all ts/tsx files
# e.g., import { Button } from "../ui/Button" -> "../common/Button"
update_imports('src/**/*.tsx', 'components/ui/', 'components/common/')
update_imports('src/**/*.tsx', '../ui/', '../common/')
update_imports('src/**/*.ts', 'components/ui/', 'components/common/')
update_imports('src/**/*.ts', '../ui/', '../common/')
