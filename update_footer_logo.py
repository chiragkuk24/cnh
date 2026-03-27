#!/usr/bin/env python3
"""
Script to update all HTML files:
1. Add space between "Chirag" and "Nursing" in logos
2. Reorder footer columns to move logo to right side
3. Remove "Make an Appointment" from header if present
"""

import os
import re

HTML_FILES = [
    'index.html',
    'about.html',
    'services.html',
    'amenities.html',
    'contact.html',
    'privacy.html',
    'terms.html'
]

def add_space_to_logo(content):
    """Add space between Chirag and Nursing in logos"""
    # Pattern for logo text without space: <span>Chirag<span class="logo-highlight">Nursing Home</span></span>
    # Replace with: <span>Chirag <span class="logo-highlight">Nursing Home</span></span>
    pattern = r'<span>Chirag<span class="logo-highlight">Nursing Home</span></span>'
    replacement = '<span>Chirag <span class="logo-highlight">Nursing Home</span></span>'
    return re.sub(pattern, replacement, content)

def reorder_footer_columns(content):
    """Reorder footer columns to move logo column to right side"""
    # This is more complex and depends on the specific structure
    # For simplicity, we'll handle each file individually or use a more robust approach
    # For now, we'll just return the content and handle manually
    return content

def remove_appointment_from_header(content):
    """Remove Make an Appointment button from header navigation"""
    # Pattern for the appointment button in nav-menu
    pattern = r'<li class="nav-item cta-nav"><a href="https://wa\.me/9416182871\?text=Hello%20Chirag%20Nursing%20Home,%20I%20would%20like%20to%20make%20an%20appointment\." class="btn btn-primary appointment-btn" target="_blank">Make an Appointment</a></li>\s*</ul>'
    # Replace with just closing </ul>
    replacement = '</ul>'
    content = re.sub(pattern, replacement, content)
    
    # Also handle case where it's not the last item
    pattern2 = r'<li class="nav-item cta-nav"><a href="https://wa\.me/9416182871\?text=Hello%20Chirag%20Nursing%20Home,%20I%20would%20like%20to%20make%20an%20appointment\." class="btn btn-primary appointment-btn" target="_blank">Make an Appointment</a></li>'
    return re.sub(pattern2, '', content)

def update_file(filename):
    """Update a single HTML file"""
    print(f"Updating {filename}...")
    
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original_content = content
    
    # Apply transformations
    content = add_space_to_logo(content)
    content = remove_appointment_from_header(content)
    
    # For footer reordering, we need to handle each file differently
    # We'll do a simple approach: if the file starts with logo column, move it to end
    # This is a simplified approach and may need adjustment
    
    if content != original_content:
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"  Updated {filename}")
        return True
    else:
        print(f"  No changes needed for {filename}")
        return False

def main():
    print("Updating HTML files...")
    
    updated_count = 0
    for filename in HTML_FILES:
        if os.path.exists(filename):
            if update_file(filename):
                updated_count += 1
        else:
            print(f"  File {filename} not found, skipping")
    
    print(f"\nDone! Updated {updated_count} files.")
    
    # Now we need to manually handle footer reordering for each file
    print("\nNote: Footer column reordering needs to be done manually for each file.")
    print("The logo column should be moved to the right side (last column).")

if __name__ == '__main__':
    main()