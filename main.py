import os

ANSWER = "In 2030, your smart fridge sighs softly and whispers, 'Another leftover night?' as you open the door for the third time."

def validate_single_line(text: str) -> str:
    if not isinstance(text, str) or not text.strip():
        raise ValueError('Answer must be non-empty text.')
    if '\n' in text or '\r' in text:
        raise ValueError('Answer must be a single line.')
    if not (1 <= len(text) <= 199):
        raise ValueError('Answer length must be between 1 and 199 characters.')
    return text

def write_entry(path: str = '/output/entry.txt') -> str:
    validated = validate_single_line(ANSWER)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(validated)
    return path

if __name__ == '__main__':
    write_entry()
