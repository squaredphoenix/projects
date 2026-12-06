import json
import requests

# Your JSON data as a string (or you can load from a file)
data_json = '''
[
  { "pokemon": "Great-Tusk" },
  { "pokemon": "Scream-Tail" },
  { "pokemon": "Brute-Bonnet" },
  { "pokemon": "Flutter-Mane" },
  { "pokemon": "Slither-Wing" },
  { "pokemon": "Sandy-Shocks" },
  { "pokemon": "Iron-Treads" },
  { "pokemon": "Iron-Bundle" },
  { "pokemon": "Iron-Hands" },
  { "pokemon": "Iron-Jugulis" },
  { "pokemon": "Iron-Moth" },
  { "pokemon": "Iron-Thorns" },
  { "pokemon": "Roaring-Moon" },
  { "pokemon": "Iron-Valiant" },
  { "pokemon": "Walking-Wake" },
  { "pokemon": "Iron-Leaves" },
  { "pokemon": "Gouging-Fire" },
  { "pokemon": "Raging-Bolt" },
  { "pokemon": "Iron-Boulder" },
  { "pokemon": "Iron-Crown" }
]
'''

def download_image_from_json(json_str):
    data = json.loads(json_str)
    for p in data:
        pokemon_name = p["pokemon"]
        url = f"https://img.pokemondb.net/sprites/home/normal/{pokemon_name.lower()}.png"
        filename = f"{pokemon_name}.png"
        
        try:
            response = requests.get(url)
            response.raise_for_status()
            with open(filename, "wb") as f:
                f.write(response.content)
            print(f"Downloaded image for {pokemon_name} as {filename}")
        except requests.exceptions.RequestException as e:
            print(f"Failed to download image for {pokemon_name}: {e}")

# Run the downloader
download_image_from_json(data_json)
