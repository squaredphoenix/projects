#include <iostream>
#include <string>

// Check for a win
bool checkWin(const std::string matrix[3][3], const std::string& symbol) {
    // Check rows and columns
    for (int i = 0; i < 3; ++i) {
        if (matrix[i][0] == symbol && matrix[i][1] == symbol && matrix[i][2] == symbol)
            return true;
        if (matrix[0][i] == symbol && matrix[1][i] == symbol && matrix[2][i] == symbol)
            return true;
    }
    // Check diagonals
    if (matrix[0][0] == symbol && matrix[1][1] == symbol && matrix[2][2] == symbol)
        return true;
    if (matrix[0][2] == symbol && matrix[1][1] == symbol && matrix[2][0] == symbol)
        return true;
    return false;
}

int main()
{
    std::string matrix[3][3];

    // Initialize the board
    for (int i = 0; i < 3; i++)
    {
        for (int j = 0; j < 3; j++)
        {
            matrix[i][j] = "[_]";
        }
    }

    int moves = 0;
    bool playerX = true;

    while (moves < 9)
    {
        // Print the board
        for (int i = 0; i < 3; ++i)
        {
            for (int j = 0; j < 3; ++j)
            {
                std::cout << matrix[i][j] << " ";
            }
            std::cout << std::endl;
        }

        int row, col;
        std::cout << "Player " << (playerX ? "X" : "O") << ", enter row and column (0-2): ";
        std::cin >> row >> col;

        // Validate input
        if (row < 0 || row > 2 || col < 0 || col > 2)
        {
            std::cout << "Invalid position. Try again.\n";
            continue;
        }
        if (matrix[row][col] != "[_]")
        {
            std::cout << "Cell already taken. Try again.\n";
            continue;
        }

        matrix[row][col] = playerX ? "[X]" : "[O]";

        // Check for win
        if (checkWin(matrix, playerX ? "[X]" : "[O]")) {
            // Print final board
            for (int i = 0; i < 3; ++i)
            {
                for (int j = 0; j < 3; ++j)
                {
                    std::cout << matrix[i][j] << " ";
                }
                std::cout << std::endl;
            }
            std::cout << "Player " << (playerX ? "X" : "O") << " wins!\n";
            return 0;
        }

        playerX = !playerX;
        moves++;
    }

    // Print final board
    for (int i = 0; i < 3; ++i)
    {
        for (int j = 0; j < 3; ++j)
        {
            std::cout << matrix[i][j] << " ";
        }
        std::cout << std::endl;
    }

    std::cout << "Game over! It's a draw.\n";
    return 0;
}