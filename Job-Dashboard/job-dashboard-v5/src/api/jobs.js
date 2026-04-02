import { db } from "../lib/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

const JOBS_COLLECTION = "jobs";

const CACHE_KEY = "allJobApplicationsCache";

export async function fetchAllApplications(forceRefresh = false) {
    if (!forceRefresh) {
        const cachedData = localStorage.getItem(CACHE_KEY);
        if (cachedData) {
            try {
                // Parse the JSON string back into a JavaScript array
                const jobsData = JSON.parse(cachedData);
                console.log("Returning applications from Local Storage cache.");
                return jobsData;
            } catch (e) {
                // Handle corrupted cache data
                console.error("Error parsing cached data:", e);
                localStorage.removeItem(CACHE_KEY); // Clear bad cache
            }
        }
    }

    try {
        console.log("Fetching applications from Firestore...");
        const jobsQuery = query(collection(db, JOBS_COLLECTION), orderBy("date", "desc"));
        const querySnapshot = await getDocs(jobsQuery);

        const jobsData = querySnapshot.docs.map((doc) => {
            const data = doc.data();

            if (data.date && typeof data.date === "string") {
                const [year, month, day] = data.date.split("-");
                data.date = `${month}-${day}-${year}`;
            }

            return {
                id: doc.id,
                ...data,
            };
        });

        localStorage.setItem(CACHE_KEY, JSON.stringify(jobsData));

        return jobsData;
    } catch (error) {
        console.error("API Error fetching jobs:", error);
        throw new Error("Failed to fetch job application data.");
    }
}
