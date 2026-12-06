import json

def remove_locations(input_file, output_file):
    try:
        # Load the original JSON data
        with open(input_file, 'r', encoding='utf-8') as f:
            data = json.load(f)

        # Iterate through the list and remove the 'locations' key
        for entry in data:
            if 'locations' in entry:
                entry.pop('locations')

        # Save the modified data to a new file
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=4)
            
        print(f"Success! Cleaned data saved to {output_file}")

    except FileNotFoundError:
        print("Error: The input file was not found.")
    except json.JSONDecodeError:
        print("Error: Failed to decode JSON. Check your file format.")

# Usage
remove_locations('pokedex.json', 'pokemon_cleaned.json')