#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

struct Move
{
    string name;
    string description;
    int power;
    int uses;
};

struct stats
{
    int hp;
    int speed;
};

struct Character
{
    string name;
    stats stats;
    vector<Move> moves;
};

int main()
{
    unordered_map<string, Move> moveMap = 
    {
        {"Slash", {"Slash", "A quick slicing attack", 50, 10}},
        {"Fireball", {"Fireball", "A ball of fire hurled at the enemy", 70, 10}},
        {"Heal", {"Heal", "Restores a small amount of HP", 0, 5}}
    };

    unordered_map<string, Character> characterMap = 
    {
        {"Aragon", {"Aragon", {120, 100}, {moveMap["Slash"]}}},
        {"Merlin", {"Merlin", {80, 90}, {moveMap["Fireball"], moveMap["Heal"]}}}
    };

    // Look up and print Merlin
    string lookupName = "Merlin";
    if (characterMap.count(lookupName))
    {
        const Character &selected = characterMap[lookupName];
        cout << "Character: " << selected.name << endl;
        cout << "HP: " << selected.stats.hp << endl;

        for (const Move &move : selected.moves)
        {
            cout << "Move: " << move.name
                 << " - " << move.description
                 << " (Power: " << move.power << ")" << endl;
        }
    }
    else
    {
        cout << "Character not found." << endl;
    }

    cout << endl;

    // Merlin takes 30 damage
    characterMap["Merlin"].stats.hp -= 30;

    cout << characterMap["Merlin"].name << "'s HP: " << characterMap["Merlin"].stats.hp << endl;

    return 0;
}
