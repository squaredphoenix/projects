// src/tests/api/jobs.tests.js (COMPLETELY REPLACE THE TOP PART)

// Define mock functions at the top level so they can be referenced
var mockGetDocs = jest.fn();
var mockQuery = jest.fn();
var mockCollection = jest.fn();
var mockOrderBy = jest.fn();

// Use doMock to ensure the mock is defined BEFORE any import attempts to resolve it
jest.doMock("../../lib/firebase", () => ({
    db: {},
}));

// 💡 CRITICAL FIX 1: Use jest.doMock for explicit module replacement
jest.doMock("firebase/firestore", () => {
    // 💡 CRITICAL FIX 2: Explicitly define the ES Module flag and exports
    return {
        __esModule: true,
        collection: mockCollection,
        getDocs: mockGetDocs,
        orderBy: mockOrderBy,
        query: mockQuery,
    };
});

describe("jobs API", () => {
    // Define fetchAllApplications inside isolateModules to load it AFTER the mocks
    let fetchAllApplications;

    // 💡 CRITICAL FIX 3: Isolate modules to ensure mocks are fresh for each run
    jest.isolateModules(() => {
        // Now require the function AFTER the mocks are defined with jest.doMock
        // Note: Using 'require' or a dynamic import might be necessary in some setups.
        fetchAllApplications = require("../../api/jobs").fetchAllApplications;
    });

    // Sample data (Keep this block as is from previous steps)
    const MOCK_FIREBASE_DATA = [
        { id: "app-1", data: () => ({ company: "Google", status: "Pending", date: new Date("2024-01-10") }) },
        { id: "app-2", data: () => ({ company: "Vercel", status: "Interview", date: new Date("2024-01-05") }) },
    ];
    const MOCK_SNAPSHOT = { docs: MOCK_FIREBASE_DATA };

    beforeEach(() => {
        jest.clearAllMocks();

        // Setup: Mock chain for successful case
        mockCollection.mockReturnValue({});
        mockQuery.mockReturnValue({});
        mockOrderBy.mockReturnValue({});
        mockGetDocs.mockResolvedValue(MOCK_SNAPSHOT);
    });

    // ------------------------------------------------------------------------
    // Test Case 1: Successful Data Fetching
    // ------------------------------------------------------------------------
    test("should fetch and format job applications correctly on success", async () => {
        const applications = await fetchAllApplications();

        // Check that Firebase functions were called
        expect(mockCollection).toHaveBeenCalledWith(expect.anything(), "jobs");
        expect(mockQuery).toHaveBeenCalledTimes(1);
        expect(mockGetDocs).toHaveBeenCalledTimes(1);

        // Check the returned data structure and content
        expect(applications).toHaveLength(2);
        expect(applications[0].company).toBe("Google");
    });

    // ------------------------------------------------------------------------
    // Test Case 2: Error Handling
    // ------------------------------------------------------------------------
    test("should throw a friendly error message when the Firebase call fails", async () => {
        const mockError = new Error("Firebase permission denied.");

        // Mock the collection call itself to throw the error immediately
        mockCollection.mockImplementation(() => {
            throw mockError;
        });

        // Expect the function call to reject/throw the specific error message we defined
        await expect(fetchAllApplications()).rejects.toThrow("Failed to fetch job application data.");

        // Assertions for error case
        expect(mockCollection).toHaveBeenCalledTimes(1);
        expect(mockGetDocs).not.toHaveBeenCalled();
    });
});
